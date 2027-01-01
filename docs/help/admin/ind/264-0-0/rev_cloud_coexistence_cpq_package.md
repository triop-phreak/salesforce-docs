---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fca89e57e9757c0190e180f4ca58e898e5100f9d78fb417b7ea6652ace951fc
title: Coexistence of Revenue Cloud with Salesforce CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_coexistence_cpq_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_coexistence_cpq_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 714df3092283a69668eb7077c48e14112414be24aa292a66cc73820d8b8289f5
description: Revenue Cloud and Salesforce CPQ can coexist in a Salesforce org that has both Revenue Cloud and Salesforce CPQ provisioned. This coexistence is applicable for Salesforce orgs with the Revenue Cloud Advanced license.
products:
  - Revenue Cloud
release: "264"
---
# Coexistence of Revenue Cloud with Salesforce CPQ

Revenue Cloud and Salesforce CPQ can coexist in a Salesforce org that has both Revenue Cloud and Salesforce CPQ provisioned. This coexistence is applicable for Salesforce orgs with the Revenue Cloud Advanced license.

  
| Enabled Features | Salesforce CPQ Impact | Revenue Cloud Impact |
| --- | --- | --- |
| Only Salesforce CPQ is installed. | Salesforce CPQ users can use all the CPQ features. Features such as quotes, document generation, Advanced Approvals, Customer Asset Lifecycle Management (CALM) Asset Generation, Order Management, and Usage-Based Pricing, work as expected. | Not applicable |
| Salesforce CPQ is installed and Revenue Cloud is enabled. Billing in Revenue Cloud is disabled. | Salesforce CPQ users can use all the CPQ features. Features such as quotes, document generation, Advanced Approvals, Customer Asset Lifecycle Management (CALM) Asset Generation, Order Management, and Usage-Based Pricing, work as expected. | Revenue Cloud works as expected. See [Supported Revenue Cloud Features](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_coexistence_cpq_package.htm&release=264.0.0&type=5). |

## Supported Revenue Cloud Features

When coexisting with Salesforce CPQ, Revenue Cloud users can:

- Create quotes, orders, and contracts.
- Activate orders to create corresponding assets.
- Amend, renew, or cancel orders, and create corresponding assets.

#### See Also

- [Manage Your Quotes with CPQ](https://help.salesforce.com/s/articleView?id=sales.cpq_master.htm&language=en_US)
- [Salesforce CPQ Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.cpq_dev_api.meta/cpq_dev_api/cpq_developer_guide_intro.htm)
- [Migrate to Revenue Management](https://help.salesforce.com/s/articleView?id=ind.rev_data_migration.htm&language=en_US)