"""Freight simulators (USD). Real sea routes (seanav), live shipments, quotes, carriers and ports; assumptions are shown on every page and are editable in the form."""
import numpy as np, pandas as pd
import blocks as B
from blocks import Q, TEAL, BLUE, AMBER, RED, VIOLET
GREY = "#8b8d98"; STORM_AREAS = {"Red Sea": (18.0, 40.0), "Arabian Sea": (15.0, 65.0), "Strait of Malacca": (3.5, 100.5), "South China Sea": (14.0, 114.0), "Bay of Biscay": (45.0, -8.0), "Cape of Good Hope": (-35.0, 20.0), "North Atlantic": (48.0, -35.0)}

def g(a, k, d):
    try: return float(a.get(k, d))
    except Exception: return float(d)

def usd(x):
    x = float(x); s = "-" if x < 0 else ""; x = abs(x); return s + ("$%.2fM" % (x / 1e6) if x >= 1e6 else "$%.1fk" % (x / 1e3) if x >= 1e4 else "${:,.0f}".format(x))

def _D():
    import domain_freight as D; return D

def hav(la1, lo1, la2, lo2):
    p = np.pi / 180; a = np.sin((la2 - la1) * p / 2) ** 2 + np.cos(la1 * p) * np.cos(la2 * p) * np.sin((lo2 - lo1) * p / 2) ** 2; return 2 * 3440.065 * np.arcsin(np.sqrt(a))

def _wrap(lon): return (np.asarray(lon, float) + 180) % 360 - 180

ASSUME = {
    "route": "Assumptions: Real sea routes on a land-masked graph. Speed 14 kn. Base freight cost $0.012/tonne-nm (scales with fuel % slider, -30% to +80%). Delay costs $120/day. Closed chokepoints avoided. Compares Route A (baseline), Route B (scenario), and Route C (distinct alternative). Variance simulates 10% std dev (P10-P90 shown). Seed=42.",
    "quote": "Assumptions: Win probability = 45% * exp(-elasticity * price change). Target margin % input recalculates pass-through price band (P10/P50/P90). Costs rise with carrier-rate, FX, and fuel shifts. Profit simulates 15% demand variance showing 10th-90th percentile bands. Seed=42.",
    "carrier": "Assumptions: Alternatives ranked by rating, on-time %, and cost index. On-time reliability shift (-20 to +10 pts) and alternative capacity shortage % are adjustable. Delay cost $120/day (1 pt on-time = 0.08 days). Variance simulated at 10%. Seed=42.",
    "weather": "Assumptions: Delay days = 0.25 * (wind - 12), capped at 7 days * storm duration multiplier (0.5x to 5x). Demurrage cost scales with delay. Variance applies 20% weather unpredictability (10th-90th percentile). Seed=42.",
    "customs": "Assumptions: Held shipments are delayed by extra dwell days * storage cost, scaled by inspection rate (0-50%). Missing-document rate and dwell penalties apply without double counting. Holding cost per day and 1-14 day schedule shown. Variance simulated at 15%. Seed=42."
}
def _cb(k): return B.callout(ASSUME[k], "info", "Simulator Assumptions")

def _lanes(limit=40):
    s = Q("SELECT s.shipment_id, s.origin_port o, s.dest_port d, s.carrier, s.weight_kg/1000.0 t, s.status FROM shipments s WHERE s.status IN ('In Transit','Port Congestion Delay','Anchorage Pending','Customs Hold') ORDER BY s.shipment_id")
    p = Q("SELECT port_name, lat, lon, congestion_index ci, avg_dwell_days dw FROM ports"); pm = {r.port_name: r for r in p.itertuples()}
    s = s[s.o.isin(pm) & s.d.isin(pm) & (s.o != s.d)]; lanes = s.groupby(["o", "d"], as_index=False).agg(n=("shipment_id", "count"), t=("t", "sum")).sort_values("n", ascending=False).head(limit); return lanes, pm

_BASE = {}; LAST = {}

def run_route(a):
    np.random.seed(42)
    import seanav; D = _D(); S = seanav.sea(); closed = [c for c in (a.get("closures") or []) if c in seanav.BLOCK_GROUPS]; area = a.get("area") or "None"
    wind = g(a, "wind", 25); cong = g(a, "add", 0); dc = g(a, "delay_cost", 120)
    fuel_shift = g(a, "fuel", 0) / 100
    rate = (12 * (1 + fuel_shift)) / 1000
    st = ((STORM_AREAS[area][0], STORM_AREAS[area][1], 700.0),) if area in STORM_AREAS and area != "None" else ()
    lanes, pm = _lanes(int(g(a, "lanes", 25))); rows = []

    for r in lanes.itertuples():
        o, d = pm[r.o], pm[r.d]; oo, dd = (o.lat, o.lon), (d.lat, d.lon)
        try:
            b = _BASE.get((r.o, r.d)) or _BASE.setdefault((r.o, r.d), S.options(oo, dd, (), (), D._access(oo), D._access(dd))); sc = S.options(oo, dd, tuple(closed), st, D._access(oo), D._access(dd)) or (S.options(oo, dd, tuple(closed), (), D._access(oo), D._access(dd)) if st else [])
        except Exception: continue
        if not b: continue
        bn = b[0]["nm"]; days0 = bn / (14 * 24) + (o.dw + d.dw) * .5
        if not sc: rows.append({"lane": f"{r.o} → {r.d}", "shipments": int(r.n), "tonnes": r.t, "nm_now": round(bn), "nm_scn": None, "days_now": round(days0, 1), "days_scn": None, "extra_cost": np.nan, "cost_p10": np.nan, "cost_p90": np.nan, "route_scn": "NO ROUTE", "route_now": b[0]["name"]}); continue
        sn = sc[0]["nm"]; days1 = sn / (14 * 24) + (o.dw + d.dw) * .5 + 0.8 * cong * 2
        base_ex = (sn - bn) * rate * r.t + (days1 - days0) * dc * r.n

        variance = np.random.normal(0, 0.1, 1000)
        sim_costs = base_ex * (1 + variance)
        p10, p90 = np.percentile(sim_costs, [10, 90])

        rows.append({"dist_cost": (sn - bn) * rate * r.t, "delay_cost": (days1 - days0) * dc * r.n, "lane": f"{r.o} → {r.d}", "shipments": int(r.n), "tonnes": r.t, "nm_now": round(bn), "nm_scn": round(sn), "days_now": round(days0, 1), "days_scn": round(days1, 1), "extra_cost": base_ex, "cost_p10": p10, "cost_p90": p90, "route_scn": sc[0]["name"], "route_now": b[0]["name"]})

    if not rows: return {"blocks": [B.callout("No active lanes found.", "warn")], "m": {}}
    d = pd.DataFrame(rows); LAST["route"] = d[d.nm_scn.notna()]; ok = d[d.nm_scn.notna()]; nor = d[d.nm_scn.isna()]; top = ok.sort_values("extra_cost", ascending=False).head(15)

    # TASK 1b: Compare three routes for the top lane
    cmp_blocks = []
    top_r = lanes.iloc[0]
    to, td = pm[top_r.o], pm[top_r.d]; too, tdd = (to.lat, to.lon), (td.lat, td.lon)
    toa, tda = D._access(too), D._access(tdd)
    b_opts = _BASE.get((top_r.o, top_r.d)) or S.options(too, tdd, (), (), toa, tda)
    sc_opts = S.options(too, tdd, tuple(closed), st, toa, tda) or (S.options(too, tdd, tuple(closed), (), toa, tda) if st else [])

    cmp_routes = []
    if b_opts:
        ra = b_opts[0]; nm_a = ra["nm"]; days_a = nm_a / (14 * 24) + (to.dw + td.dw) * .5
        fc_a = nm_a * rate * top_r.t; dc_a = 0.0; tot_a = fc_a + dc_a
        sim_a = tot_a * (1 + np.random.normal(0, 0.1, 1000))
        p10_a, p90_a = np.percentile(sim_a, [10, 90])
        cmp_routes.append({"key": "Route A (Baseline)", "name": ra["name"], "nm": round(nm_a), "days": round(days_a, 1), "fuel_cost": fc_a, "delay_cost": dc_a, "tot_cost": tot_a, "p10": p10_a, "p90": p90_a})

        if sc_opts:
            rb = sc_opts[0]; nm_b = rb["nm"]; days_b = nm_b / (14 * 24) + (to.dw + td.dw) * .5 + 0.8 * cong * 2
            fc_b = nm_b * rate * top_r.t; dc_b = max(0.0, days_b - days_a) * dc * top_r.n; tot_b = fc_b + dc_b
            sim_b = tot_b * (1 + np.random.normal(0, 0.1, 1000))
            p10_b, p90_b = np.percentile(sim_b, [10, 90])
            cmp_routes.append({"key": "Route B (Disrupted)", "name": rb["name"], "nm": round(nm_b), "days": round(days_b, 1), "fuel_cost": fc_b, "delay_cost": dc_b, "tot_cost": tot_b, "p10": p10_b, "p90": p90_b})

            # Condition 3: Route C must be distinct from A and B and must not cross a closed chokepoint
            rc = None
            if len(sc_opts) > 1 and abs(sc_opts[1]["nm"] - nm_b) > 50 and abs(sc_opts[1]["nm"] - nm_a) > 50:
                rc = sc_opts[1]
            if not rc:
                for alt_choke in ["suez", "panama", "malacca", "hormuz", "bosphorus"]:
                    if alt_choke not in closed:
                        c_cand = S.route(too, tdd, tuple(closed) + (alt_choke,), st, toa, tda)
                        if c_cand and abs(c_cand["nm"] - nm_b) > 50 and abs(c_cand["nm"] - nm_a) > 50:
                            v = c_cand["via"]; c_name = ("via " + " + ".join(v[:3])) if v else "alternative sea route"
                            rc = {"name": c_name + f" (avoiding {alt_choke})", "nm": c_cand["nm"], "via": c_cand["via"]}
                            break
            if rc:
                nm_c = rc["nm"]; days_c = nm_c / (14 * 24) + (to.dw + td.dw) * .5 + 0.8 * cong * 2
                fc_c = nm_c * rate * top_r.t; dc_c = max(0.0, days_c - days_a) * dc * top_r.n; tot_c = fc_c + dc_c
                sim_c = tot_c * (1 + np.random.normal(0, 0.1, 1000))
                p10_c, p90_c = np.percentile(sim_c, [10, 90])
                cmp_routes.append({"key": "Route C (Alternative)", "name": rc["name"], "nm": round(nm_c), "days": round(days_c, 1), "fuel_cost": fc_c, "delay_cost": dc_c, "tot_cost": tot_c, "p10": p10_c, "p90": p90_c})

    if cmp_routes:
        min_c = min(r["tot_cost"] for r in cmp_routes); min_d = min(r["days"] for r in cmp_routes)
        for r in cmp_routes:
            flags = []
            if r["tot_cost"] == min_c: flags.append("Cheapest")
            if r["days"] == min_d: flags.append("Fastest")
            r["flags"] = ", ".join(flags) if flags else "–"

        cmp_df = pd.DataFrame(cmp_routes)
        cmp_cats = [r["key"] for r in cmp_routes]
        days_map = {r["key"]: r["days"] for r in cmp_routes}
        cost_map = {r["key"]: round(r["tot_cost"] / 1000, 1) for r in cmp_routes}

        cmp_blocks = [
            B.card(f"Three-Route Comparison: {top_r.o} → {top_r.d} (Busiest Lane: {int(top_r.n)} shipments, {top_r.t:,.0f} t)",
                   B.table(cmp_df[["key", "name", "flags", "nm", "days", "fuel_cost", "delay_cost", "tot_cost", "p10", "p90"]],
                           ["key", "name", "flags", B.num_col("nm", "distance (nm)", "int"), B.num_col("days", "transit days", "num"),
                            B.num_col("fuel_cost", "fuel cost", "money"), B.num_col("delay_cost", "delay cost", "money"),
                            B.num_col("tot_cost", "total cost", "money"), B.num_col("p10", "P10 cost", "money"), B.num_col("p90", "P90 cost", "money")],
                           title="Route comparison table", h=200, key="rt_cmp_t"),
                   B.chart(B.bar(cmp_cats, {"transit days": [days_map[k] for k in cmp_cats], "total cost ($k)": [cost_map[k] for k in cmp_cats]}, colors=[BLUE, TEAL]), h=240, key="rt_cmp_b"))
        ]
        if len(cmp_routes) < 3:
            cmp_blocks.append(B.callout(f"Only {len(cmp_routes)} distinct routes found for lane {top_r.o} → {top_r.d} under current scenario constraints.", "info"))

    fuel_kpi_sub = f"P90 Worst Case: {usd(ok.cost_p90.sum())} · fuel {g(a, 'fuel', 0):+.0f}%"
    bl = [_cb("route"), B.kpis(("Lanes re-routed", int((ok.route_scn != ok.route_now).sum()), f"of {len(d)} active lanes"), ("Lanes with no route", len(nor), "blocked completely" if len(nor) else "none", "Critical" if len(nor) else None), ("Expected Extra Cost", usd(ok.extra_cost.sum()), fuel_kpi_sub), ("Average extra days", f"{(ok.days_scn - ok.days_now).mean():+.1f}", None, "Critical" if (ok.days_scn - ok.days_now).mean() > 3 else None)),
          B.card("Extra days on the worst lanes", B.chart(B.bar(top.lane, {"days now": list(top.days_now), "days under scenario": list(top.days_scn)}, horizontal=True, colors=[GREY, RED]), h=360, key="rt_c")),
          B.table(d.sort_values("extra_cost", ascending=False).head(25), ["lane", B.num_col("shipments", "shipments", "int"), B.num_col("nm_scn", "nm scenario", "int"), B.num_col("days_scn", "days scenario", "num"), B.num_col("extra_cost", "expected extra cost", "money"), B.num_col("cost_p10", "10th pct cost", "money"), B.num_col("cost_p90", "90th pct cost", "money"), "route_scn"], title="Lane by lane", h=420, key="rt_t")] + cmp_blocks
    return {"blocks": bl, "m": {"extra": float(ok.extra_cost.sum()), "no_route": len(nor), "rerouted": int((ok.route_scn != ok.route_now).sum()), "extra_days": float((ok.days_scn - ok.days_now).mean()), "lanes": len(d), "fuel_pct": float(g(a, "fuel", 0)), "routes_compared": int(len(cmp_routes))}}

def run_quote(a):
    np.random.seed(42)
    fuel, car, disc, fx, el = g(a, "pct", 0) / 100, g(a, "carrier", 0) / 100, g(a, "discount", 0) / 100, g(a, "fx", 0) / 100, g(a, "elasticity", 2.0)
    target_margin_in = g(a, "target_margin", 0)
    q = Q("SELECT quote_id, carrier, base_cost, insurance, customs_fee, fuel_surcharge, final_price, margin_pct FROM freight_quotes WHERE final_price>0 ORDER BY created_at DESC LIMIT 400")
    if not len(q): return {"blocks": [B.callout("No quotes yet.", "warn")], "m": {}}
    p0 = q.final_price; c0 = p0 * (1 - q.margin_pct / 100)
    c1 = c0 + q.base_cost * ((1 + car) * (1 + fx) - 1) + q.customs_fee * fx + q.fuel_surcharge * fuel; m0 = (p0 - c0) / p0
    hold = p0
    if target_margin_in > 0:
        target_m = target_margin_in / 100.0
        pass_ = c1 / (1 - min(0.9, max(0.02, target_m))) * (1 - disc)
    else:
        pass_ = c1 / (1 - m0.clip(.02, .6)) * (1 - disc)

    ev = lambda price, cost: (.45 * np.exp(-el * (price / p0 - 1)).clip(0, 2) * (price - cost)).sum()
    grid = np.arange(-.10, .21, .02)
    curve, p10_curve, p90_curve = [], [], []

    for x in grid:
        price_scen = p0 * (1 + x)
        win_prob = .45 * np.exp(-el * (price_scen / p0 - 1)).clip(0, 2)
        profit = win_prob * (price_scen - c1)
        var = np.random.normal(0, 0.15, (1000, len(profit)))
        sim_prof = profit.values * (1 + var)
        curve.append(profit.sum())
        p10_curve.append(np.percentile(sim_prof.sum(axis=1), 10))
        p90_curve.append(np.percentile(sim_prof.sum(axis=1), 90))

    bi = int(np.argmax(curve)); bx = float(grid[bi])
    q = q.assign(margin_now=m0, margin_hold=(hold - c1) / hold, margin_pass=(pass_ - c1) / pass_, cost_up=c1 - c0)
    kp = lambda v: float(v.mean())

    # TASK 2b: Price Band output (low P10 / expected P50 / high P90)
    var_price = np.random.normal(0, 0.15, (1000, len(pass_)))
    sim_pass = pass_.values * (1 + var_price)
    p10_per_q = np.percentile(sim_pass, 10, axis=0)
    p50_per_q = pass_.values
    p90_per_q = np.percentile(sim_pass, 90, axis=0)
    agg_p10 = float(p10_per_q.sum()); agg_p50 = float(p50_per_q.sum()); agg_p90 = float(p90_per_q.sum())
    q = q.assign(price_p10=p10_per_q, price_p50=p50_per_q, price_p90=p90_per_q)

    # TASK 2c: Win probability output
    win_probs = [float(.45 * np.exp(-el * x)) for x in grid]
    opt_win_prob = float(.45 * np.exp(-el * bx))
    opt_total_price = float((p0 * (1 + bx)).sum())

    bl = [_cb("quote"), B.kpis(("Margin if prices are held", f"{kp(q.margin_hold):.1%}", f"now {kp(q.margin_now):.1%}", "Critical" if kp(q.margin_hold) < kp(q.margin_now) - .03 else None), ("Margin if costs are passed through", f"{kp(q.margin_pass):.1%}", f"price {((pass_ / p0).mean() - 1):+.1%}"), ("Quotes under 5% margin", int((q.margin_hold < .05).sum()), None, "Critical" if (q.margin_hold < .05).sum() > (q.margin_now < .05).sum() else None), ("Best price move", f"{bx:+.0%}", f"expected profit {usd(max(curve))}")),
          B.row(B.card("Expected Profit Band vs Price Change", B.chart(B.line([f"{x:+.0%}" for x in grid], {"Expected Profit": [round(v) for v in curve], "90th Pct": [round(v) for v in p90_curve], "10th Pct": [round(v) for v in p10_curve]}, area=False, colors=[TEAL, GREY, GREY], dashed=("90th Pct", "10th Pct"), markers=True), h=260, key="qt_c"), sub="Win probability falls as price rises. Gray dashed lines show 10th-90th percentile simulated outcomes."),
                B.card("Extra cost per quote", B.chart(B.hist(list(q.cost_up), bins=18, color=AMBER), h=260, key="qt_h"))),
          B.table(q.sort_values("margin_hold").head(15)[["quote_id", "carrier", "final_price", "cost_up", "margin_now", "margin_hold", "margin_pass"]], ["quote_id", "carrier", B.num_col("final_price", "price", "money"), B.num_col("cost_up", "extra cost", "money"), B.num_col("margin_now", "margin now", "pct"), B.num_col("margin_hold", "margin if held", "pct"), B.num_col("margin_pass", "margin if passed on", "pct")], title="Quotes to reprice first", h=400, open={"kind": "quote", "col": "quote_id"}, key="qt_t"),
          # New Task 2b & 2c additions placed below existing blocks
          B.row(B.card("Price Band Summary (Aggregate P10 / P50 / P90)",
                       B.kpis(("P10 Low Price", usd(agg_p10), "10th percentile downside"), ("P50 Expected Price", usd(agg_p50), f"Target margin {target_margin_in:.0f}%" if target_margin_in > 0 else "Current margin baseline"), ("P90 High Price", usd(agg_p90), "90th percentile risk cap")),
                       B.table(q.sort_values("margin_hold").head(10)[["quote_id", "carrier", "final_price", "price_p10", "price_p50", "price_p90", "margin_pass"]],
                               ["quote_id", "carrier", B.num_col("final_price", "current price", "money"), B.num_col("price_p10", "P10 low", "money"), B.num_col("price_p50", "P50 expected", "money"), B.num_col("price_p90", "P90 high", "money"), B.num_col("margin_pass", "target margin", "pct")],
                               title="Price Bands per Quote", h=280, key="qt_pb_t")),
                B.card("Win Probability vs Price Change",
                       B.chart(B.line([f"{x:+.0%}" for x in grid], {"Win Probability (%)": [round(wp * 100, 1) for wp in win_probs]}, colors=[BLUE], markers=True), h=220, key="qt_wp"),
                       B.kpis(("Win Probability at Best Price", f"{opt_win_prob:.1%}", f"Best price move {bx:+.0%}"), ("Optimal Repriced Revenue", usd(opt_total_price), f"Max profit: {usd(max(curve))}")),
                       sub=f"Win probability model: 45% * exp(-elasticity * price_change). At {bx:+.0%}, expected profit is maximized."))]
    return {"blocks": bl, "m": {"margin_hold": kp(q.margin_hold), "margin_now": kp(q.margin_now), "margin_loss": float(((q.margin_now - q.margin_hold) * p0).sum()), "best_move": bx, "best_gain": float(max(curve) - ev(p0, c1)), "under5": int((q.margin_hold < .05).sum()), "price_p10": agg_p10, "price_p50": agg_p50, "price_p90": agg_p90, "win_prob_opt": opt_win_prob, "price_opt": opt_total_price}}

def run_carrier(a):
    np.random.seed(42)
    name = a.get("carrier"); loss = g(a, "loss", 100) / 100; dc = g(a, "delay_cost", 120); c = Q("SELECT name, rating, on_time_pct ot, avg_cost_index ci, risk_level FROM carriers")
    if not name or name not in set(c.name): name = Q("SELECT carrier, COUNT(*) n FROM shipments WHERE carrier IS NOT NULL GROUP BY carrier ORDER BY n DESC LIMIT 1").carrier[0]
    act = Q("SELECT shipment_id, carrier, weight_kg/1000.0 t, status FROM shipments WHERE status IN ('In Transit','Quoted','Anchorage Pending','Port Congestion Delay')"); load = act.groupby("carrier").size(); mine = act[act.carrier == name].sample(frac=loss, random_state=3) if len(act[act.carrier == name]) else act.iloc[0:0]

    # TASK 3a: On-time reliability change (points)
    ot_shift = g(a, "ot_shift", 0)
    ot_target = a.get("ot_target", "alternatives")
    if ot_shift != 0:
        if ot_target == "all": c["ot"] = np.clip(c["ot"] + ot_shift, 0, 100)
        else: c.loc[c.name != name, "ot"] = np.clip(c.loc[c.name != name, "ot"] + ot_shift, 0, 100)

    c = c.assign(score=c.rating / 5 * 40 + c.ot * .4 - c.ci * 12 - (c.risk_level.str.lower().map({"low": 0, "medium": 6, "high": 14}).fillna(6))); cur = c[c.name == name].iloc[0]
    alts = c[(c.name != name) & c.name.isin(load.index)].sort_values("score", ascending=False).head(6).copy()

    # TASK 3b: Capacity shortage at alternatives %
    shortage = g(a, "shortage", 0) / 100.0
    if shortage == 0: alts["cap"] = (load.reindex(alts.name).values * .30).round().clip(min=1)
    else: alts["cap"] = (load.reindex(alts.name).values * .30 * (1 - shortage)).round().clip(min=0)

    rows = []; room = dict(zip(alts.name, alts.cap))
    for r in mine.itertuples():
        pick = next((n for n in alts.name if room[n] > 0), None)
        if pick:
            room[pick] -= 1; al = alts[alts.name == pick].iloc[0];
            base_delay = max(0, cur.ot - al.ot) * .08 * dc
            var = np.random.normal(0, 0.1, 1000); sim = base_delay * (1 + var)
            rows.append({"shipment": r.shipment_id, "tonnes": r.t, "from": name, "to": pick, "cost_index": al.ci - cur.ci, "on_time": al.ot - cur.ot, "delay_cost": base_delay, "delay_p90": np.percentile(sim, 90)})
        else: rows.append({"shipment": r.shipment_id, "tonnes": r.t, "from": name, "to": "NO CAPACITY", "cost_index": np.nan, "on_time": np.nan, "delay_cost": np.nan, "delay_p90": np.nan})
    d = pd.DataFrame(rows)
    if not len(d): return {"blocks": [B.callout(f"{name} has no active shipments.", "info")], "m": {"unplaced": 0}}
    LAST["carrier"] = d; ok = d[d.to != "NO CAPACITY"]; ex = float((ok.cost_index * ok.tonnes * 400).sum()) + float(ok.delay_cost.sum())

    # TASK 3c: Carrier Ranking table and chart under disruption
    avg_t = float(mine.t.mean()) if len(mine) else 15.0
    ranking_rows = []
    for rank_idx, al in enumerate(alts.itertuples(), 1):
        ci_cost = (al.ci - cur.ci) * avg_t * 400
        ot_cost = max(0.0, cur.ot - al.ot) * 0.08 * dc
        exp_cost = ci_cost + ot_cost
        ranking_rows.append({"rank": rank_idx, "carrier": al.name, "rating": al.rating, "on_time_pct": round(al.ot, 1), "cost_index": round(al.ci, 2), "risk": al.risk_level, "capacity_left": int(room.get(al.name, 0)), "score": round(al.score, 1), "expected_cost_if_used": exp_cost})
    rank_df = pd.DataFrame(ranking_rows)

    bl = [_cb("carrier"), B.kpis(("Shipments displaced", len(d), f"{name}, {loss:.0%} capacity lost"), ("Re-placed", len(ok), f"{len(d) - len(ok)} with no capacity", "Critical" if len(d) > len(ok) else None), ("Average cost index change", f"{ok.cost_index.mean():+.2f}" if len(ok) else "–"), ("Expected Extra cost", usd(ex), f"P90 Worst Delay Cost: {usd(ok.delay_p90.sum())}")),
          B.card("Where the load goes", B.chart(B.bar(list(ok.groupby("to").size().index), {"shipments": list(ok.groupby("to").size().values)}, colors=[BLUE]), h=240, key="cr_c")),
          B.table(d.head(40), ["shipment", B.num_col("tonnes", "tonnes", "num"), "from", "to", B.num_col("cost_index", "cost index Δ", "num"), B.num_col("on_time", "on-time Δ (pts)", "num"), B.num_col("delay_cost", "expected delay cost", "money"), B.num_col("delay_p90", "90th pct delay cost", "money")], title="Re-assignments", h=380, key="cr_t"),
          B.card("Carrier Ranking & Alternative Capacity",
                 B.chart(B.bar(list(rank_df.carrier), {"composite score": list(rank_df.score)}, horizontal=True, colors=[TEAL]), h=200, key="cr_rank_b"),
                 B.table(rank_df, ["rank", "carrier", B.num_col("rating", "rating", "num"), B.num_col("on_time_pct", "on-time %", "num"), B.num_col("cost_index", "cost index", "num"), "risk", B.num_col("capacity_left", "cap left", "int"), B.num_col("score", "score", "num"), B.num_col("expected_cost_if_used", "exp cost if used", "money")], title="Alternative Carrier Ranking", h=240, key="cr_rank_t"),
                 sub="Expected cost if used = cost index adjustment for average shipment tonnage + delay penalty from lower on-time reliability.")]
    return {"blocks": bl, "m": {"displaced": len(d), "unplaced": len(d) - len(ok), "extra": ex, "ot_shift": float(ot_shift), "capacity_shortage_pct": float(shortage * 100)}}

def run_weather(a):
    np.random.seed(42)
    area = a.get("area") or "Red Sea"; wind = g(a, "wind", 25); rad = g(a, "radius", 900); dem = g(a, "demurrage", 900)
    dur = g(a, "duration", 1.0)
    la, lo = STORM_AREAS.get(area, STORM_AREAS["Red Sea"])
    try: v = Q("SELECT v.shipment_id, v.lat, v.lon, v.progress, s.origin_port o, s.dest_port d, s.weight_kg/1000.0 t FROM vessels v JOIN shipments s USING(shipment_id)")
    except Exception: v = Q("SELECT shipment_id, 0.0 lat, 0.0 lon, 0.0 progress, origin_port o, dest_port d, weight_kg/1000.0 t FROM shipments")
    p = Q("SELECT port_name, lat, lon, avg_dwell_days dw, congestion_index ci FROM ports")
    v["dist"] = hav(v.lat.values, _wrap(v.lon.values), la, lo); hit = v[v.dist <= rad].copy(); p["dist"] = hav(p.lat.values, p.lon.values, la, lo); ph = p[p.dist <= rad]

    delay = lambda w: min(7.0, max(0.0, .25 * (w - 12))) * dur
    dd = delay(wind)
    hit["delay_days"] = dd * (1 - hit.dist / rad * .5)
    hit["base_cost"] = hit.delay_days * dem

    var = np.random.normal(0, 0.2, (len(hit), 1000))
    sim_costs = hit.base_cost.values[:, None] * (1 + var)
    hit["cost"] = hit.base_cost
    hit["cost_p10"] = np.percentile(sim_costs, 10, axis=1)
    hit["cost_p90"] = np.percentile(sim_costs, 90, axis=1)

    sw = [(w, round(delay(w), 1), round(delay(w) * dem * max(len(hit), 0))) for w in (12, 18, 24, 30, 36)]
    # TASK 4b: Duration sensitivity chart
    dur_list = [0.5, 1.0, 2.0, 3.0, 5.0]
    sdur = [(d, round(min(7.0, max(0.0, .25 * (wind - 12))) * d, 1), round(min(7.0, max(0.0, .25 * (wind - 12))) * d * dem * max(len(hit), 0))) for d in dur_list]

    # TASK 4c: Clear dual numbers (days and $) in KPIs
    dem_per_vessel = dd * dem
    bl = [_cb("weather"), B.kpis(("Vessels inside the storm", len(hit), f"of {len(v)} tracked", "Critical" if len(hit) > 5 else None),
                                 ("Delay per vessel", f"{dd:.1f} days ({usd(dem_per_vessel)})", f"demurrage {usd(dem_per_vessel)} · wind {wind:g} m/s · dur {dur}x"),
                                 ("Expected Delay + Demurrage", usd(hit.cost.sum()), f"{hit.delay_days.sum():.1f} total delay days · P90 {usd(hit.cost_p90.sum())}"),
                                 ("Ports in the storm", len(ph), ", ".join(ph.port_name.head(3)) or "none")),
          B.row(B.card("Cost vs wind speed", B.chart(B.bar([f"{w} m/s" for w, _, _ in sw], {"cost": [c for _, _, c in sw]}, colors=[AMBER]), h=240, key="wx_s"), sub="For the vessels currently inside the radius"),
                B.card("Cost vs storm duration", B.chart(B.bar([f"{d}x" for d, _, _ in sdur], {"delay days": [dy for _, dy, _ in sdur], "demurrage ($)": [c for _, _, c in sdur]}, colors=[BLUE, TEAL]), h=240, key="wx_dur"), sub="Scaling from 0.5x to 5.0x storm duration")),
          B.table(hit.sort_values("cost", ascending=False).head(25)[["shipment_id", "o", "d", "t", "dist", "delay_days", "cost", "cost_p10", "cost_p90"]].rename(columns={"o": "origin", "d": "destination"}), [{"k": "shipment_id", "label": "shipment", "type": "id"}, "origin", "destination", B.num_col("t", "tonnes", "num"), B.num_col("dist", "nm from centre", "int"), B.num_col("delay_days", "delay days", "num"), B.num_col("cost", "expected cost", "money"), B.num_col("cost_p10", "10th pct cost", "money"), B.num_col("cost_p90", "90th pct cost", "money")], title="Vessels affected", h=380, open={"kind": "shipment", "col": "shipment_id"}, key="wx_t")]
    return {"blocks": bl, "m": {"hit": len(hit), "cost": float(hit.cost.sum()), "delay": dd, "duration": float(dur), "demurrage_per_vessel": float(dem_per_vessel)}}

def run_customs(a):
    np.random.seed(42)
    hp, dw, sc, duty = g(a, "hold", 20) / 100, g(a, "dwell", 4), g(a, "storage", 180), g(a, "duty", 0)
    insp_rate = g(a, "inspection", 5) / 100
    md_rate = g(a, "missing_doc_rate", 0) / 100
    md_delay = g(a, "missing_doc_delay", 2)

    adjusted_hp = hp * (1 + (insp_rate * 2))

    s = Q("SELECT shipment_id, dest_port d, eta, weight_kg/1000.0 t, status FROM shipments WHERE status IN ('In Transit','Port Congestion Delay','Anchorage Pending','Customs Hold')").sort_values("eta")
    n_held = int(round(len(s) * adjusted_hp))
    held = s.head(n_held).copy()
    held["dwell_days"] = dw
    held["category"] = "Customs Hold"

    # Condition 2: No double counting between held and missing-document shipments
    rem = s.iloc[n_held:].copy()
    n_md = int(round(len(s) * md_rate))
    missing = rem.head(n_md).copy()
    missing["dwell_days"] = md_delay
    missing["category"] = "Missing Document"

    all_delayed = pd.concat([held, missing], ignore_index=True) if len(missing) else held
    base_cost = len(held) * dw * sc + len(missing) * md_delay * sc
    var = np.random.normal(0, 0.15, 1000)
    sim_costs = base_cost * (1 + var)
    cost_p10, cost_p90 = np.percentile(sim_costs, [10, 90])

    # TASK 5c: Holding cost per day and 1, 3, 5, 7, 14 days schedule
    holding_cost_per_day = len(held) * sc
    sched_days = [1, 3, 5, 7, 14]
    sched_costs = [d * holding_cost_per_day for d in sched_days]

    by = all_delayed.groupby("d").size().sort_values(ascending=False).head(10)
    q = Q("SELECT SUM(customs_fee) cf, SUM(final_price) fp, COUNT(*) n FROM freight_quotes"); cf, fp = float(q.cf[0] or 0), float(q.fp[0] or 1); dcost = cf * duty / 7.5

    bl = [_cb("customs"), B.kpis(("Shipments held", len(held), f"{adjusted_hp:.0%} of {len(s)} inbound" + (f" + {len(missing)} missing docs" if len(missing) else ""), "Critical" if len(held) > 20 else None),
                                 ("Holding cost per day", usd(holding_cost_per_day), f"{len(held)} held × {usd(sc)}/day"),
                                 ("Expected Storage + delay cost", usd(base_cost), f"P90 Risk: {usd(cost_p90)}"),
                                 ("Duty impact on open quotes", usd(dcost), f"{dcost / fp:.1%} of quote value", "Critical" if dcost / fp > .02 else None),
                                 ("Port most affected", by.index[0] if len(by) else "–", f"{int(by.iloc[0])} delayed" if len(by) else "")),
          B.row(B.card("Delayed shipments by destination", B.chart(B.bar(list(by.index), {"delayed": [int(x) for x in by.values]}, horizontal=True, colors=[VIOLET]), h=280, key="cu_c")),
                B.card("Holding cost schedule (1 to 14 days)", B.chart(B.bar([f"{d}d" for d in sched_days], {"cost": sched_costs}, colors=[AMBER]), h=280, key="cu_sched"), sub=f"Daily holding cost {usd(holding_cost_per_day)} for {len(held)} held shipments")),
          B.table(all_delayed.head(25), [{"k": "shipment_id", "label": "shipment", "type": "id"}, "d", "eta", B.num_col("t", "tonnes", "num"), "category", B.num_col("dwell_days", "dwell (days)", "num"), "status"], title="Shipments delayed at customs", h=360, open={"kind": "shipment", "col": "shipment_id"}, key="cu_t")]
    return {"blocks": bl, "m": {"held": len(held), "cost": base_cost, "duty_impact": dcost, "holding_cost_per_day": float(holding_cost_per_day), "missing_docs": len(missing)}}

RUN = {"route": run_route, "carriers": run_carrier, "weather": run_weather, "quotes": run_quote, "margin": run_quote, "customs": run_customs}
