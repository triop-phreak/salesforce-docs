---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22ee01aaf494b76a9af28a958031031edfde940dea6543c7a77976a3e95f503d
title: "Step 3: Configure Account Engagement"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_pardot_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_pardot_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18f98112d3ce64a1e0b49b7797c7b3a712e176addd5c2190a4865e617c16638b
description: To wrap up connector setup, map custom fields and users, test the connector, and perform an initial sync.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Step 3: Configure Account Engagement

To wrap up connector setup, map custom fields and users, test the connector, and perform an initial sync.

- **[Connect Account Engagement and Salesforce Users](https://help.salesforce.com/s/articleView?id=mktg.pardot_connect_users_parent.htm&release=264.0.0&type=5)**  
    Salesforce User Sync connects your Account Engagement and Salesforce users and lets you manage Account Engagement user access from Marketing Setup. User Sync transfers user management to Salesforce and Account Engagement user records become read-only. User Sync is the recommended method for managing Salesforce and Account Engagement users. However, if that’s not the right solution for you at this time, map Salesforce and Account Engagement users and enable Salesforce single sign-on to allow them to access Account Engagement.
- **[Map Salesforce and Account Engagement Custom Fields](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_map_custom_fields.htm&release=264.0.0&type=5)**  
    To allow syncing, map prospect and account custom fields.
- **[Test the Salesforce Connector](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_test_connector.htm&release=264.0.0&type=5)**  
    After you set up the Salesforce Connector, you can test it to make sure that it syncs properly.
- **[Trigger the Initial Prospect Sync](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_initial_prospect_sync.htm&release=264.0.0&type=5)**  
    After you’ve connected Salesforce and Account Engagement, import existing leads and contacts into Account Engagement. The connector doesn’t automatically create prospects from existing Salesforce leads and contacts. After import, Account Engagement syncs the prospect record with the existing Salesforce lead or contact record. Future updates to records in either system then sync automatically.

#### See Also

- [Step 1: Install the Package and Enable Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_v2_step1.htm&release=264.0.0&type=5 "To share prospect and opportunity data, a Salesforce admin can install the Account Engagement AppExchange package. If you purchased your business unit after February 11, 2019, enable the package from Salesforce.")
- [Step 2: Configure Salesforce for the Salesforce Connector](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_configure_salesforce_parent.htm&release=264.0.0&type=5 "During configuration, a Salesforce admin can map custom fields, add Account Engagement components to page layouts, and grant data access to users.")