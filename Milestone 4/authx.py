"""authx adapter: 100% backwards-compatible wrapper over auth.py and rbac.py.
Preserves existing caller signatures for hardening, views_misc, worker, live_engine, privacy, live_rbac, server.py.
"""
import auth
import rbac
import time

ADMIN_EMAIL_ID = "admin@infosys.com"
DEMO = "admin@infosys.com"
QUESTIONS = auth.SECURITY_QUESTIONS
ROLES = rbac.ROLES

_prefs = {}

def init():
    auth.init_db()
    auth.seed_defaults()

def decode(token_or_sid):
    if not token_or_sid: return None
    u = auth.user_from_token(token_or_sid)
    if u: return u
    # Legacy lookup fallback
    return auth.find_user(token_or_sid)

def login(identifier, password):
    r = auth.login({"identifier": identifier, "password": password})
    if r.get("ok"):
        return True, "OK", r.get("user")
    return False, r.get("msg", "Login failed"), None

def token(u):
    return auth.make_token(u)

def register_verified(username, email, password, sq, sa, otp):
    r = auth.signup({"username": username, "email": email, "password": password, "sq": sq, "sa": sa, "otp": otp})
    return r.get("ok", False), r.get("msg", "Registered successfully")

def send_otp(email, purpose="register"):
    r = auth.forgot({"email": email, "purpose": purpose})
    return r.get("ok", False), r.get("msg", "OTP sent")

def question_for(email_or_user):
    return auth.question_for(email_or_user)

def reset(email, answer, password):
    r = auth.reset({"email": email, "answer": answer, "password": password, "confirm": password})
    return r.get("ok", False), r.get("msg", "Password reset successful")

def reset_with_otp(email, otp, password):
    r = auth.reset({"email": email, "otp": otp, "password": password, "confirm": password})
    return r.get("ok", False), r.get("msg", "Password reset successful")

def revoke(tok_or_email):
    try: auth.logout(tok_or_email)
    except Exception: pass

def users():
    rows = auth.list_users()
    res = []
    for r in rows:
        d = dict(r)
        d["status"] = "Active" if auth.is_active(d) else "Inactive"
        res.append(d)
    return res

def set_role(email, role):
    u = auth.find_user(email)
    if not u: return False, "User not found"
    admin_u = {"username": "admin", "role": "Admin"}
    r = auth.admin_set_role(admin_u, u["id"], role)
    return r.get("ok", False), r.get("msg", "Role updated")

def unlock(email):
    u = auth.find_user(email)
    if not u: return False, "User not found"
    admin_u = {"username": "admin", "role": "Admin"}
    r = auth.admin_set_lock(admin_u, u["id"], False)
    return r.get("ok", False), r.get("msg", "Unlocked")

def deactivate(email, on=True):
    u = auth.find_user(email)
    if not u: return False, "User not found"
    admin_u = {"username": "admin", "role": "Admin"}
    if on:
        r = auth.admin_set_lock(admin_u, u["id"], True, "deactivated")
    else:
        r = auth.admin_set_lock(admin_u, u["id"], False)
    return r.get("ok", False), r.get("msg", "Done")

def invite(email, role):
    admin_u = {"username": "admin", "role": "Admin"}
    un = email.split("@")[0]
    r = auth.admin_add_user(admin_u, {"email": email, "username": un, "role": role, "temp": True})
    return r.get("ok", False), r.get("msg", "Invited")

def update_name(email, username):
    u = auth.find_user(email)
    if not u: return False, "User not found"
    r = auth.change_username(u, username)
    return r.get("ok", False), r.get("msg", "Updated")

def change_password(email, old_pw, new_pw):
    u = auth.find_user(email)
    if not u: return False, "User not found"
    r = auth.change_password(u, old_pw, new_pw, new_pw)
    return r.get("ok", False), r.get("msg", "Password updated")

def profile(email):
    u = auth.find_user(email)
    pr = _prefs.get((email or "").lower(), {"lang": "English"})
    return {"user": auth.public_user(u) if u else {}, "prefs": pr}

def set_prefs(email, **kw):
    em = (email or "").lower()
    p = _prefs.setdefault(em, {"lang": "English"})
    p.update(kw)

def hash_pw(pw):
    return auth.hash_text(pw)

def strength(pw):
    ok, bad = auth.is_strong_password(pw)
    return 4 if ok else 2
