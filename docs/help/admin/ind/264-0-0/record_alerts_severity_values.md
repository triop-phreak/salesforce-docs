---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1ffb5efd5d7fe57b58c59de1757a21fbb144599e4aa42b2d9f13da3d0585cc1
title: Customize Severity Values for Record Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_severity_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_severity_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0c56a6438666c752e5518f6e4cd293a794401057799cef70900bc1987c5038e
description: Create custom severity values that reflect your company’s preferred severity scale. The default values are Info, Error, and Warning.
products:
  - Manufacturing
release: "264"
---
# Customize Severity Values for Record Alerts

Create custom severity values that reflect your company’s preferred severity scale. The default values are Info, Error, and Warning.

When you create a value for the Severity field, the warning icon is associated with the field automatically. Your users can change the icon as needed.

When you create a record alert, the severity value defaults to the value from the record alert category.

1. From Setup, in **Object Manager**, click **Record Alert**.
2. On the **Fields & Relationships** page, click **Severity**.
3. In the **Severity Picklist Values** list, click **New**.
    
    ![Record alert severity values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-record_alerts-264-0-0-production-enus/6a47dcc1-7428-40ee-ac0e-477f5d751dd1/record_alerts/images/record_alerts_severity_values.png)
4. Specify the severity values that make sense for your users, and save your changes.