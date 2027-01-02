---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 195a79111a07818de7c1dbe431f3264cba2700e62d72b19f4b621777c459b2d0
title: Ensure Access to Subscriptions and Data-Driven Alerts
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/subscribe_alert_access.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c30950ea950b0972d2dcd5da9f715ab87dc57567bbab7c7210bbe434b207f1c
description: Ensure users can access subscriptions and data-driven alerts.
---
[Skip to main content](#main-content)

# Ensure Access to Subscriptions and Data-Driven Alerts

To ensure that users see the Subscribe and Alert buttons in the Tableau Server toolbar and can receive related emails, do the following:

- **Configure SMTP and event notifications on Tableau Server**: See [Set Up a Site for Subscriptions](https://help.tableau.com/v0.0/server-linux/en-us/subscribe.htm).
- **Ensure that users have an email address in Tableau Server**: Users can update their email address on [their account settings page](http://onlinehelp.tableau.com/current/pro/desktop/en-us/useracct.htm).
- **Embed database credentials or don't require them**: To email data in a view, Tableau Server needs to access the data without user involvement. This can be accomplished by using a workbook with embedded database credentials, a Tableau Server data source, or data that doesn't require credentials (such as a file that's included with the workbook at publish time).
- **Ensure that users can access needed workbooks and views**: Access to workbooks and views on the server is controlled by the View permission. To receive images of content in email messages, users also need the Download Image/PDF permission. For more information, see [Permissions](https://help.tableau.com/v0.0/server-linux/en-us/permissions.htm#permissioncapabilities).
- **Avoid trusted authentication for embedded views**: If you use restricted tickets (the default) to render an embedded view, the Subscribe and Alert buttons don't appear.
    
    (Alerts only) Ensure that users can access published data sources with View and Connect capabilities.