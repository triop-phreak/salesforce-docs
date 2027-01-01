---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3747ee5758029e02bf56822687ce15ce54f5e6c1761c9ddf5be85a843f8f60dc
title: Use Analytics and Data Features in Non-Production Environments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_26_1_cip_non_prod.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_1_cip_non_prod.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3fc7febd186ad4c0e5cf5b65e6190246dbf5490292878b473ece2f3640c10db
description: Test integrations, validate dataflows, and develop configurations with non-production B2C Commerce instances.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Use Analytics and Data Features in Non-Production Environments

Test integrations, validate dataflows, and develop configurations with non-production B2C Commerce instances.

**Where:** This change applies to these B2C Commerce product areas:

- Reports & Dashboards
- Data Cloud
- JDBC Connector
- Salesforce B2C Commerce Intelligence Connector

**Why:** Previously, these features were available only on production instances handling live traffic. You can now turn on these features on non-production instances to test configurations and validate dataflows before deploying to production.

**How:** In Business Manager, turn on the **Enable Reports & Dashboards Data Tracking** feature switch for your non-production instance. Supported instances include on-demand sandboxes, development instances, staging instances, and production instances in designated test realms.

#### See Also

- [_Salesforce Help_: Reports & Dashboard FAQ](https://help.salesforce.com/s/articleView?id=cc.b2c_reports_and_dashboards_faqs.htm&language=en_US)
- [_Salesforce Help_: Using Non-Production B2C Commerce Environments with Data Cloud](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_non_production_environments.htm&language=en_US)
- [_Salesforce Help_: Set Feature Switches (Toggles) in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_feature_switches.htm&language=en_US)
- [_B2C Commerce Developer Guide_: Setting Up the B2C Commerce Intelligence JDBC Driver](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/jdbc_access_guide.html)
- [_Data 360 Integration Guide_: Set Up a Salesforce B2C Commerce Intelligence Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-b2ce-connection.html)