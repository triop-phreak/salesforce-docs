---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 274c9b4e775ad91b8ad8be55fceda2a5aeec14433a6d3e05ce04d88f2cef3479
title: Migrate to an Easier Way to Require Single Sign-On (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_require_sso.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_require_sso.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d9b26cc332f71edfa1b2457a7f73fac1e48853e800a99e228af85df2eab3ca0
description: Salesforce is making it easier for you to require single sign-on (SSO) for your users. If you currently require SSO by using a legacy configuration, this release update automatically migrates your org to a simpler configuration. This update is available starting in November 2026. Salesforce enforces this update in sandboxes starting on January 7, 2027 and in production orgs starting on February 4, 2027.
products:
  - Cross Cloud
release: "264"
---
# Migrate to an Easier Way to Require Single Sign-On (Release Update)

Salesforce is making it easier for you to require single sign-on (SSO) for your users. If you currently require SSO by using a legacy configuration, this release update automatically migrates your org to a simpler configuration. This update is available starting in November 2026. Salesforce enforces this update in sandboxes starting on January 7, 2027 and in production orgs starting on February 4, 2027.

**Where:** This change is available in Lightning Experience and Salesforce Classic in all editions. This change applies only to orgs that use [this legacy configuration](https://help.salesforce.com/s/articleView?id=xcloud.sso_enforce_sso_login.htm&language=en_US) to require SSO. If you use delegated authentication, or if you don’t require SSO, this release update doesn’t affect you.

**When:** Salesforce enforces this update in sandboxes starting on January 7, 2027 and in production orgs starting on February 4, 2027. If you need more time, you can [request an extension](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_extension.htm&language=en_US) by using the self-service tool in the release update.

**Why:** If you currently use [this legacy configuration](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.sso_enforce_sso_login.htm&type=5) to require SSO for specific users, Salesforce migrates your org to a new, simpler configuration. The new configuration uses a single user permission, “Single Sign-On Required,” to require SSO. Like the legacy configuration, the new configuration blocks designated SSO users from direct login, but it’s simpler for admins to set up and maintain. It requires one user permission, “Single Sign-On Required,” instead of a combination of org-wide SSO settings and the “Is Single Sign-On Enabled” permission. Users who try to log in with a username and password see a clearer error message that tells them to use SSO.

The new configuration also supports a new, optional permission called “Emergency Direct Login Access.” This permission allows “break-glass” login access for SSO-only users in case they must log in directly. As you prepare for this release update, you can also test the new “Emergency Direct Login Access” permission.

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Migrate to an Easier Way to Require Single Sign-On, follow the testing and activation steps.

Salesforce migrates your org to the new configuration in two phases:

- Auto-assignment: Auto-assignment starts the migration process within your org, but doesn’t enforce this release update or affect the end user experience. Salesforce assigns the “Single Sign-On Required” user permission to all existing profiles and permission sets that have the legacy “Is Single Sign-On Enabled” permission. Salesforce doesn’t remove the legacy “Is Single Sign-On Enabled” permission, and your org continues to use the legacy configuration until enforcement.
- Enforcement: With enforcement, Salesforce stops supporting the legacy configuration and only supports the new configuration. As before, end users can’t log in with their username and password via the UI or API, but now they see an updated error message for these login attempts. For admins, the Login History shows a descriptive status for the login attempt.
    
    After enforcement, admins can no longer edit the legacy “Disable login with Salesforce credentials” setting on the Single Sign-On Settings page. The legacy “Is Single Sign-On Enabled” permission remains assigned to permission sets and profiles, but it no longer works. Enforcement can affect API integrations that assign the legacy permission.

To prepare for enforcement, check whether you have users with the legacy “Is Single Sign-On Enabled” permission. Review the configuration changes that take effect after migration. Prepare your end users and support team for the updated error message and Login History status. If you manage permission sets and profiles through API integrations, update integrations to assign the new “Single Sign-On Required” permission instead of the legacy permission.

#### See Also

- [_Salesforce Help_: Require Users to Log In with SSO (Legacy Configuration)](https://help.salesforce.com/s/articleView?id=xcloud.sso_enforce_sso_login.htm&language=en_US)
- [_Knowledge Article_: Security Change: New SSO-Required Permission and Automatic Legacy Configuration Migration](https://help.salesforce.com/s/articleView?id=005461455&type=1&language=en_US)
- [_Salesforce Help_: Request an Extension for a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_extension.htm&language=en_US)