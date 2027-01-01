---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d01d612a895bdfee6c2eca843d9b618bc0673c3b641015a88d3256e9f6e5a1d
title: Choose a Sync Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_sync_needs_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_sync_needs_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b92e8fbebf24f8931b332f7855a8e1400f5144a676736c88f1da251ed0f356db
description: When the integration user is set as the connector user, the connector syncs all records for objects that sync between Account Engagement and Salesforce. If you want to sync a subset of records, use Marketing Data Sharing to select the records to sync. Use the included integration user, or configure your own connector user.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Choose a Sync Method

When the integration user is set as the connector user, the connector syncs all records for objects that sync between Account Engagement and Salesforce. If you want to sync a subset of records, use Marketing Data Sharing to select the records to sync. Use the included integration user, or configure your own connector user.

When using Marketing Data Sharing, we recommend that you use the integration user instead of configuring your own connector user. The integration user is preconfigured with the necessary permissions and doesn’t require an additional license.

- **[Account Engagement Integration User](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_integration_user.htm&release=264.0.0&type=5)**  
    The integration user is an automatically provisioned user that connects to Salesforce to sync data. After a Salesforce admin completes Account Engagement setup, the integration user allows the two systems to sync.
- **[Configure the Connector User](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_connector_user_parent.htm&release=264.0.0&type=5)**  
    The connector user is a user that facilitates data syncing. These tasks apply only to business units that aren’t using the Pardot integration user.

#### See Also

- [Configure the Connector User](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_connector_user_parent.htm&release=264.0.0&type=5 "The connector user is a user that facilitates data syncing. These tasks apply only to business units that aren’t using the Pardot integration user.")