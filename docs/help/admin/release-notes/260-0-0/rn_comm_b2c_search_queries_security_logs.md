---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 912a178b07b3b5f15f4d7ecb20a8c01fd82bf87bca22fe5b8f33476388032aa0
title: Capture Customer and Order Search Queries in Security Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_comm_b2c_search_queries_security_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_b2c_search_queries_security_logs.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4a93d2516fbfce28b88b3819214574cd1b2688c8634e6f196a4c4826ed700bb
description: Capture information about user-initiated search queries from Business Manager or via APIs for customer and order data. The log lists the user name, search parameters, and timestamp.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Capture Customer and Order Search Queries in Security Logs

Capture information about user-initiated search queries from Business Manager or via APIs for customer and order data. The log lists the user name, search parameters, and timestamp.

**Where:** This change applies to B2C Commerce.

**How:** To activate search query logging, in Business Manager, click App Launcher, and then select **Administration** | **Global Preferences** | **Feature Switches**. Turn on **Enable logging of search parameters**.

![Image showing the search parameter feature switch](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/commerce/rn_comm_b2c_26_4_search_parameter_log.png)

#### See Also

- [_Salesforce Help_: Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_log_center.htm&language=en_US)