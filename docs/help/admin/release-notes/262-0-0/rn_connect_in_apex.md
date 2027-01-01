---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00e603176375ac9aece829e532b97771e0f3a42d5dfc4873e9e0d77c17dd3fe4
title: "ConnectApi (Connect in Apex): New and Changed Classes and Enums"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_connect_in_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7c1d735f2c35d916ded396ecef572a191de6bc4aa871ee58134264695896734
description: Create custom experiences in Salesforce using Connect in Apex.
products:
  - Cross Cloud
release: "262"
---
# ConnectApi (Connect in Apex): New and Changed Classes and Enums

Create custom experiences in Salesforce using Connect in Apex.

Many Connect REST API resource actions are exposed as static methods on Apex classes in the `ConnectApi` namespace. These methods use other `ConnectApi` classes to input and return information. The `ConnectApi` namespace is referred to as _Connect in Apex._

- **[ConnectApi Rate Limit Changes](https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_rate_limits.htm&release=262.0.0&type=5)**  
    To avoid potentially restrictive per user, per namespace, per hour ConnectApi rate limits, we migrated orgs to the per org, per 24-hour Salesforce Platform API rate limit. Only method calls that require Chatter are subject to the per user, per namespace, per hour rate limit.
- **[New Connect in Apex Classes](https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_classes.htm&release=262.0.0&type=5)**  
    These classes are new.
- **[Changed Connect in Apex Output Classes](https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_output_classes.htm&release=262.0.0&type=5)**  
    These output classes have changes.
- **[Changed Connect in Apex Enums](https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_enums.htm&release=262.0.0&type=5)**  
    These enums have changes.

#### See Also

- [Connect REST API](https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_api.htm&release=262.0.0&type=5 "Integrate mobile apps, intranet sites, and third-party web applications with Salesforce using Connect REST API.")
- [_Apex Reference Guide_: ConnectApi Namespace](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_connect_api.htm)
- [_Connect REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_what_is_chatter_connect.htm)