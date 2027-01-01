---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baf9e8da756291829e1c0b6a711cf6c5c10c254b6c404739dd32854a06868550
title: Invalidate User Session for Improved Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_invalidate_user_session_for_improved_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_invalidate_user_session_for_improved_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6bf796e4bc7c3ca47c4d2153bb0eb5c4709ff305188e86ec7aeaf529c48e61e
description: To improve security, Account Manager user sessions are invalidated when an account is edited, reset, deleted, or the password is changed.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Invalidate User Session for Improved Security

To improve security, Account Manager user sessions are invalidated when an account is edited, reset, deleted, or the password is changed.

**How:** The following user state changes invalidate a user session.

- **Edit a User Account:** When a user is logged into Account Manager, and you remove their Account Manager-related roles or unassign them from an organization, the user session is automatically invalidated. To continue their session, the user must log in again.
- **Reset a User Account:** When a user is logged in and you delete their account, the user session is automatically invalidated. To continue their session, the user must log in again.
- **Delete an Account:** When a user is logged in and you delete their account, the user session is automatically invalidated. To continue their session, the user must log in again.
- **Change Account Password:** When a user is logged in and resets their password, their session is automatically invalidated. To continue their session, the user must log in again.