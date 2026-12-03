"""Capability RBAC for the live layer.
Bridges directly to rbac.py so that all 5 roles, menus, and capability checks are completely unified.
"""
import rbac
from rbac import (
    ROLES,
    ROLE_MENU,
    ROLE_CAPS,
    ROLE_BLURB,
    caps,
    has_cap,
    menu_ids,
    nav_for,
    can_open_page,
    can_open_entity,
)

CAPS = rbac.ROLE_CAPS
SCOPED = {"Customer"}

def norm(role):
    r = (role or "").strip()
    for k in rbac.ROLES:
        if k.lower() == r.lower(): return k
    return "Admin" if "admin" in r.lower() else "Customer"

def can(role, cap):
    return rbac.has_cap(norm(role), cap)

def scope_for(email):
    from live_engine import conn
    try:
        c = conn(); c.execute("CREATE TABLE IF NOT EXISTS user_scope(email TEXT PRIMARY KEY, entity TEXT)")
        r = c.execute("SELECT entity FROM user_scope WHERE email=?", ((email or "").lower(),)).fetchone(); return r[0] if r else None
    except Exception: return None

def set_scope(email, entity):
    from live_engine import conn
    c = conn(); c.execute("CREATE TABLE IF NOT EXISTS user_scope(email TEXT PRIMARY KEY, entity TEXT)"); c.execute("INSERT OR REPLACE INTO user_scope VALUES(?,?)", (email.lower(), entity)); c.commit()
