---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5749c3e6cd1bb4a42e3eecb48e6eb93d3a07b1a8a734e01af8688196b1e6e56
title: Ensure Access to Subscriptions and Data-Driven Alerts
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/subscribe_alert_access.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70abec2a65d54d42c859a98bcc0f3e1e2f7def1cdc40529e34d9364bedbf0a90
description: Ensure users can access subscriptions and data-driven alerts.
---
[Skip to main content](#main-content)

# Ensure Access to Subscriptions and Data-Driven Alerts

To ensure that users see the Subscribe and Alert buttons in the Tableau Server toolbar and can receive related emails, do the following:

- **Configure SMTP and event notifications on Tableau Server**: See [Set Up a Site for Subscriptions](https://help.tableau.com/v0.0/server/en-us/subscribe.htm).
- **Ensure that users have an email address in Tableau Server**: Users can update their email address on [their account settings page](http://onlinehelp.tableau.com/current/pro/desktop/en-us/useracct.htm).
- **Embed database credentials or don't require them**: To email data in a view, Tableau Server needs to access the data without user involvement. This can be accomplished by using a workbook with embedded database credentials, a Tableau Server data source, or data that doesn't require credentials (such as a file that's included with the workbook at publish time).
- **Ensure that users can access needed workbooks and views**: Access to workbooks and views on the server is controlled by the View permission. To receive images of content in email messages, users also need the Download Image/PDF permission. For more information, see [Permissions](https://help.tableau.com/v0.0/server/en-us/permissions.htm#permissioncapabilities).
- **Avoid trusted authentication for embedded views**: If you use restricted tickets (the default) to render an embedded view, the Subscribe and Alert buttons don't appear.
    
    (Alerts only) Ensure that users can access published data sources with View and Connect capabilities.