---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ae53e004da2cc7b9ed76b76202435975c821e6845405baa708e4b72d1a6114f
title: Session Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_overview_sessions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_overview_sessions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48dc759b0c9e09bc567f25442ff491522800796d6fd593eb6f543d5d63e554f8
description: After logging in, a user establishes a session with the platform. Use session security to limit exposure to your network when a user leaves the computer unattended while still logged in. Session security also limits the risk of internal attacks, such as when one employee tries to use another employee’s session. Choose from several session settings to control session behavior.
products:
  - Security
release: "264"
---
# Session Security

After logging in, a user establishes a session with the platform. Use session security to limit exposure to your network when a user leaves the computer unattended while still logged in. Session security also limits the risk of internal attacks, such as when one employee tries to use another employee’s session. Choose from several session settings to control session behavior.

You can control when an inactive user session expires. The default session timeout is two hours of inactivity. When the session timeout is reached, users are prompted with a dialog that allows them to log out or continue working. If they don’t respond to this prompt, they’re logged out.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note When users close a browser window or tab, they aren’t automatically logged out from their Salesforce session. Ensure that your users are aware of this behavior and that they end all sessions properly by selecting **Your Name** | **Logout**.

User sessions can expire when a new Salesforce major release takes effect. To avoid disruptions, start a new session after a major release. To see major release dates for your instance, go to [Trust Status](https://status.salesforce.com/), search for your instance, and click the maintenance tab.

You can restrict access to certain types of resources based on the security level associated with the authentication method for the user’s current session. By default, each login method has one of two security levels: Standard or High Assurance. You can change the session security level and define policies so that specified resources are available only to users assigned a High Assurance level. For details, see [Session-level Security in Modify Session Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.admin_sessions.htm&release=264.0.0&type=5 "Use the Session Settings screen to configure session security. You can configure settings such as the session connection type, timeout restrictions, and IP address ranges to protect against malicious attacks.").

You can control whether your org stores user logins and whether they can appear from the Switcher with the settings **Enable caching and autocomplete on login page**, **Enable user switching**, and **Remember me until logout**.

- **[Modify Session Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.admin_sessions.htm&release=264.0.0&type=5)**  
    Use the Session Settings screen to configure session security. You can configure settings such as the session connection type, timeout restrictions, and IP address ranges to protect against malicious attacks.
- **[Enable Browser Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.browser_security.htm&release=264.0.0&type=5)**  
    Browser security settings protect sensitive information and monitor SSL certificates.
- **[Control Access to Browser Features](https://help.salesforce.com/s/articleView?id=xcloud.security_browser_features.htm&release=264.0.0&type=5)**  
    To control whether requests to an external (non-Salesforce) server or URL can access the user’s camera and microphone, enable the Permissions-Policy HTTP header. Then select when to allow access to each of these browser features.
- **[Require Step-Up Authentication for Sensitive Operations](https://help.salesforce.com/s/articleView?id=xcloud.security_step_up_authentication.htm&release=264.0.0&type=5)**  
    To protect sensitive operations, such as modifying security settings, require users to verify their identity first. For example, require step-up authentication to manage password policies or to edit user details.
- **[Require High-Assurance Session Security for Sensitive Operations](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_require_ha_session.htm&release=264.0.0&type=5)**  
    To secure different setup areas in your org, require a high-assurance level of security for sensitive operations, such as accessing platform encryption and managing IP addresses. You can also block users from accessing these setup areas.
- **[View User Session Information on the Session Management Page](https://help.salesforce.com/s/articleView?id=xcloud.security_user_session_info.htm&release=264.0.0&type=5)**  
    Monitor and protect Salesforce by reviewing active sessions and session details on the Session Management page in Setup. You can create custom list views, view details about a user associated with a specific session, and easily end suspicious sessions. Salesforce admins can view all active user sessions, and non-admins see only their sessions.
- **[User Session Types](https://help.salesforce.com/s/articleView?id=xcloud.security_session_types.htm&release=264.0.0&type=5)**  
    Learn about the session types in the User Session Information page to help you monitor and protect your org.

#### See Also

- [_Knowledge Article_: Preferred Alternatives to IP Allowlisting on Hyperforce](https://help.salesforce.com/s/articleView?id=000394078&type=1&language=en_US)