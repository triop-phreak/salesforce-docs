---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 001bf99865e5b3c0ab4f1ddf96993664400c17a9b2eac8266c514693c3819ba2
title: "ConnectApi (Connect in Apex): New and Changed Classes and Enums"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_connect_in_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e94f72390f5301cc1a804001dbc4dfda433b15e83781c801102fad6fee9e18a
description: Create custom experiences in Salesforce using Connect in Apex.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# ConnectApi (Connect in Apex): New and Changed Classes and Enums

Create custom experiences in Salesforce using Connect in Apex.

Many Connect REST API resource actions are exposed as static methods on Apex classes in the `ConnectApi` namespace. These methods use other `ConnectApi` classes to input and return information. The `ConnectApi` namespace is referred to as _Connect in Apex._

- **[ConnectApi Rate Limit Changes](https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_rate_limits.htm&release=260&type=5)**  
    To avoid potentially restrictive per user, per namespace, per hour ConnectApi rate limits, we’re migrating orgs to the per org, per 24-hour Salesforce Platform API rate limit. Orgs created in Summer ’24 and later are already using the Salesforce Platform API rate limit. For migrated and new orgs, only method calls that require Chatter are subject to the per user, per namespace, per hour rate limit.
- **[New Connect in Apex Classes](https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_classes.htm&release=260&type=5)**  
    These classes are new.
- **[Changed Connect in Apex Input Classes](https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_input_classes.htm&release=260&type=5)**  
    These input classes have changes.
- **[Changed Connect in Apex Output Classes](https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_output_classes.htm&release=260&type=5)**  
    These output classes have changes.
- **[Changed Connect in Apex Enums](https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_enums.htm&release=260&type=5)**  
    These enums have changes.

#### See Also

- [Connect REST API](https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_api.htm&release=260&type=5 "Integrate mobile apps, intranet sites, and third-party web applications with Salesforce using Connect REST API.")
- [_Apex Reference Guide_: ConnectApi Namespace](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_connect_api.htm)
- [_Connect REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_what_is_chatter_connect.htm)