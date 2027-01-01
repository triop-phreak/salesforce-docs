---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98254baf72894e5d46cd2af197fc18db425e7460119823606d0f2b39b183f62b
title: Create a Record Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a9b2f04f7e1d0b617e868310d3cd73d72d9d958d8057056793e421ace0d41df
description: You can generate Record Alerts from data within Salesforce or from an external system.
products:
  - Manufacturing
release: "264"
---
# Create a Record Alert

You can generate Record Alerts from data within Salesforce or from an external system.

1. On the Record Alerts tab, click **New**.
    
    The New Record Alert window can take a minute to open.
2. For **What Record**, select the record whose data will trigger the record alert.
3. For Parent Record, select the related user, account, or contact.
4. Select a Record Alert Category.
5. To make this a working record alert, select **Active**.
6. If you're working with data from outside Salesforce, provide a Source System ID.
7. Provide a Subject and a detailed Description. These values are visible on the record alert component on the What Record.
8. If you want to stop generating alerts at some point, select a Valid Until Date and Time.
9. Select a Severity, which is populated from the record alert category if one is specified, and save your changes.
    
    When you create a value for the Severity field, the warning icon is associated with the field automatically. Your users can change the icon as needed.

![New record alert](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-record_alerts-264-0-0-production-enus/6a47dcc1-7428-40ee-ac0e-477f5d751dd1/record_alerts/images/record_alerts_new.png)