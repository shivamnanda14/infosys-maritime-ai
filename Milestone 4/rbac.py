"""Role-Based Access Control for FreightQuote AI.

ROLE_MENU  : role -> set of page ids the role may open (also enforced on /api/page/<id>)
ROLE_CAPS  : role -> set of capability names (checked by need(ctx, capability) in every action route)

Capability names
  copilot   use the AI Copilot
  view      read the internal operational pages (tables, agent tickets, margins ...)
  view_own  read only the records that belong to the user's own customer account
  quote     create a spot quote
  run       run agents / refresh weather
  approve   re-route a voyage
  resolve   edit customs data (attach documents to a held shipment or quote)
  storm     inject a demo storm
  users     manage users and roles, read the activity log (Admin dashboard)
"""
ROLES = ["Admin", "Operations Manager", "Freight Broker", "Auditor", "Customer"]
ROLE_BLURB = {
    "Admin": "Platform operator",
    "Operations Manager": "Runs logistics",
    "Freight Broker": "Sells and prices",
    "Auditor": "Compliance reviewer",
    "Customer": "External shipper",
}
PUBLIC_SIGNUP_ROLE = "Customer"          # self-registration always creates a Customer

PAGES = ["dashboard", "copilot", "route", "quotes", "carriers", "weather", "margin", "customs", "runagents", "twin", "approvals", "tickets", "feeds", "reports", "profile", "admin", "users"]
PAGE_LABEL = {"runagents": "Run agents", "copilot": "AI Copilot", "route": "Route AI", "quotes": "Spot Quotes", "carriers": "Carriers", "weather": "Weather Risk",
              "margin": "Margin", "customs": "Customs", "admin": "Admin", "twin": "Digital Twin", "approvals": "Approvals", "reports": "Reports", "feeds": "Data Feeder", "dashboard": "Dashboard", "profile": "My Profile"}

ROLE_MENU = {
    "Admin":              {"dashboard", "copilot", "approvals", "runagents", "route", "quotes", "carriers", "weather", "margin", "customs", "twin", "reports", "feeds", "admin", "users", "profile"},
    "Operations Manager": {"dashboard", "copilot", "approvals", "runagents", "route", "carriers", "weather", "customs", "twin", "reports", "feeds", "profile"},
    "Freight Broker":     {"dashboard", "copilot", "quotes", "carriers", "margin", "reports", "profile"},
    "Auditor":            {"dashboard", "copilot", "approvals", "route", "quotes", "carriers", "weather", "margin", "customs", "twin", "reports", "profile"},
    "Customer":           {"dashboard", "copilot", "quotes", "reports", "profile"},
}

ROLE_CAPS = {
    "Admin":              {"copilot", "view", "quote", "run", "approve", "resolve", "storm", "users", "feeder", "admin"},
    "Operations Manager": {"copilot", "view", "quote", "run", "approve", "resolve", "feeder"},
    "Freight Broker":     {"copilot", "view", "quote", "resolve"},
    "Auditor":            {"copilot", "view"},
    "Customer":           {"copilot", "quote", "view_own"},
}

ROLE_DATA = {
    "Admin":              {"ports", "carriers", "shipments", "quotes", "weather", "customs", "tickets", "customers"},
    "Operations Manager": {"ports", "carriers", "shipments", "weather", "customs", "tickets"},
    "Freight Broker":     {"ports", "carriers", "quotes", "customers"},
    "Auditor":            {"ports", "carriers", "shipments", "quotes", "weather", "customs", "tickets", "customers"},
    "Customer":           {"own_quotes", "own_shipments"},
}

KIND_PAGES = {"quote": {"quotes", "margin"}, "shipment": {"route", "weather", "customs", "carriers"}, "port": {"route", "weather", "carriers", "customs"}}

def role_of(user):
    r = (user or {}).get("role")
    return r if r in ROLE_MENU else None

def menu_ids(role):
    r = role_of({"role": role} if isinstance(role, str) else role)
    return set(ROLE_MENU.get(r, set()))

def caps(role):
    r = role_of({"role": role} if isinstance(role, str) else role)
    return set(ROLE_CAPS.get(r, set()))

def has_cap(role, cap):
    r = role_of({"role": role} if isinstance(role, str) else role)
    if not r: return False
    user_caps = ROLE_CAPS.get(r, set())
    if cap == "admin": return ("users" in user_caps or "admin" in user_caps)
    if cap == "users": return ("users" in user_caps or "admin" in user_caps)
    if cap == "view": return ("view" in user_caps or "view_own" in user_caps)
    return cap in user_caps

def can_open_page(role, pid):
    r = role_of({"role": role} if isinstance(role, str) else role)
    return bool(r and pid in ROLE_MENU.get(r, set()))

def can_open_entity(role, kind):
    r = role_of({"role": role} if isinstance(role, str) else role)
    if not r: return False
    return bool(ROLE_MENU.get(r, set()) & KIND_PAGES.get(kind, set()))

def permission_rows():
    return [{"page": p, "label": PAGE_LABEL.get(p, p), **{r: (p in ROLE_MENU[r]) for r in ROLES}} for p in PAGES]

def permission_markdown():
    h = ["Page"] + ROLES; rows = [[PAGE_LABEL.get(p, p)] + [("Yes" if p in ROLE_MENU[r] else "–") for r in ROLES] for p in PAGES]
    w = [max(len(str(x)) for x in col) for col in zip(h, *rows)]
    fmt = lambda row: "| " + " | ".join(str(val).ljust(width) for val, width in zip(row, w)) + " |"
    sep = "| " + " | ".join("-" * width for width in w) + " |"
    return "\n".join([fmt(h), sep] + [fmt(r) for r in rows])

def nav_for(role):
    allowed = menu_ids(role)
    return [{"id": p, "label": PAGE_LABEL.get(p, p)} for p in PAGES if p in allowed]
