---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a66d76deb7773ed4ab007a297a9b51acab41bbfa63d1e611ede0136b34f1231d
title: About National Change of Address Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ip_about_ncoa_data_integrity.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ip_about_ncoa_data_integrity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 048a0f7979e87ecf2936ee9b9818916dc8d91b78d583ce2891594ffc35dac3e2
description: National Change of Address (NCOA) updates in Data Integrity make it easy for you to keep up with constituents when they update their address. NCOA updates may also qualify your organization for postal discounts.
products:
  - Nonprofit
release: "264"
---
# About National Change of Address Updates

National Change of Address (NCOA) updates in Data Integrity make it easy for you to keep up with constituents when they update their address. NCOA updates may also qualify your organization for postal discounts.

Only US, Canadian, and UK addresses are supported for NCOA updates. UK gone-away addresses are also supported. If you [set up a National Change of Address provider](https://help.salesforce.com/s/articleView?id=sfdo.ip_set_up_ncoa.htm&release=264.0.0&type=5 "Set up your Melissa Data SmartMover license for US or Canadian addresses. Similarly, set up your contract with Data8 for UK addresses.") using a Melissa Data SmartMover license or with Data8, you can schedule one-time or recurring NCOA updates to keep up with constituents when they move.

When an NCOA update is found, a new Address record with a new Address ID is created for the Household Account. If the old Address record was set as the Default Address for the Household Account and its Contacts, the new Address is set as the new Default Address.