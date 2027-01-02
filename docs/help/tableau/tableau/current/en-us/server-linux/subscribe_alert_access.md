---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8165f4d0971145c353834fcfaeab99f3a648782679dfbd069634a211e721319d
title: Ensure Access to Subscriptions and Data-Driven Alerts
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/subscribe_alert_access.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbbb4309cd9b328d14ea8697a97d550ae8b45008cac6eef8ef0ba750e3fb9818
description: Ensure users can access subscriptions and data-driven alerts.
---
[Skip to main content](#main-content)

# Ensure Access to Subscriptions and Data-Driven Alerts

To ensure that users see the Subscribe and Alert buttons in the Tableau Server toolbar and can receive related emails, do the following:

- **Configure SMTP and event notifications on Tableau Server**: See [Set Up a Site for Subscriptions](https://help.tableau.com/current/server-linux/en-us/subscribe.htm).
- **Ensure that users have an email address in Tableau Server**: Users can update their email address on [their account settings page](http://onlinehelp.tableau.com/current/pro/desktop/en-us/useracct.htm).
- **Embed database credentials or don't require them**: To email data in a view, Tableau Server needs to access the data without user involvement. This can be accomplished by using a workbook with embedded database credentials, a Tableau Server data source, or data that doesn't require credentials (such as a file that's included with the workbook at publish time).
- **Ensure that users can access needed workbooks and views**: Access to workbooks and views on the server is controlled by the View permission. To receive images of content in email messages, users also need the Download Image/PDF permission. For more information, see [Permissions](https://help.tableau.com/current/server-linux/en-us/permissions.htm#permissioncapabilities).
- **Avoid trusted authentication for embedded views**: If you use restricted tickets (the default) to render an embedded view, the Subscribe and Alert buttons don't appear.
    
    (Alerts only) Ensure that users can access published data sources with View and Connect capabilities.