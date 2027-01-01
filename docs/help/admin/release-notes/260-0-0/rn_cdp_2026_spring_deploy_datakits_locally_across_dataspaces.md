---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d73799eaf58089c5bd84b7ee9eae0a034915721f8124efca1cd486903f4ccb7c
title: Deploy Data Kits Across Data Spaces
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cdp_2026_spring_deploy_datakits_locally_across_dataspaces.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_deploy_datakits_locally_across_dataspaces.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35e63de5fc96721f770c975c3cdb9e37495e2864079dde9e2eb9acc099933cdf
description: Replicate your Data 360 metadata and process definitions between data spaces within the same sandbox. Previously, to replicate configurations, such as calculated insights and segments, you manually recreated them in each data space. This process was time-consuming and prone to error. With local data kit deployment, you can create a standard data kit in your default data space. Then, deploy the data kit to other data spaces to ensure consistency and centralized governance. This feature supports standard data kits only. It doesn’t support DevOps data kits.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Deploy Data Kits Across Data Spaces

Replicate your Data 360 metadata and process definitions between data spaces within the same sandbox. Previously, to replicate configurations, such as calculated insights and segments, you manually recreated them in each data space. This process was time-consuming and prone to error. With local data kit deployment, you can create a standard data kit in your default data space. Then, deploy the data kit to other data spaces to ensure consistency and centralized governance. This feature supports standard data kits only. It doesn’t support DevOps data kits.

**Where:** This change applies to Data 360 sandboxes in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available on a rolling basis starting in March 2026.

**How:** In your Data 360 provisioned sandbox org, go to **Data Kits**. Create a standard data kit type from your default data space. Select target data space and click **Local Data Kit Deploy**. Data 360 automatically updates existing components or creates ones with the appropriate data space prefix.

#### See Also

- [_Salesforce Help_: Replicate Data 360 Configurations Using Local Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_replicate_data360_configurations_using_local_data_kits.htm&language=en_US)