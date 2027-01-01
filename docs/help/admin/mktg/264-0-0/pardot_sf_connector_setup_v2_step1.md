---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80baaafffd38cf5731b17ea60c8d99c120b44b66bf6137343562a9a0cd89f07d
title: "Step 1: Install the Package and Enable Account Engagement"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_v2_step1.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_v2_step1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f0ff11c0f31a18171aa6e9a47a0e73a09ea8c573b099ab96d67f8268075f00d
description: To share prospect and opportunity data, a Salesforce admin can install the Account Engagement AppExchange package. If you purchased your business unit after February 11, 2019, enable the package from Salesforce.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Step 1: Install the Package and Enable Account Engagement

To share prospect and opportunity data, a Salesforce admin can install the Account Engagement AppExchange package. If you purchased your business unit after February 11, 2019, enable the package from Salesforce.

1. **[Install the AppExchange Application for Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_install_package.htm&release=264.0.0&type=5)**  
    Before setting up your Salesforce connector, install the Account Engagement (Pardot) AppExchange package in your Salesforce org.
2. **[Enable Account Engagement in Salesforce](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_setup_assistant.htm&release=264.0.0&type=5)**  
    A Salesforce admin must enable new business units and appoint an Account Engagement admin. If you have multiple business units, appoint an Account Engagement admin to each unit.
3. **[Configure and Unpause the Salesforce Connector (v2)](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_v2_setup_add_connector.htm&release=264.0.0&type=5)**  
    Version 2 of the Salesforce connector is created in a paused state. An Account Engagement admin must configure the connector and unpause it to begin syncing data.

#### See Also

- [Step 2: Configure Salesforce for the Salesforce Connector](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_configure_salesforce_parent.htm&release=264.0.0&type=5 "During configuration, a Salesforce admin can map custom fields, add Account Engagement components to page layouts, and grant data access to users.")
- [Step 3: Configure Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_pardot_configure.htm&release=264.0.0&type=5 "To wrap up connector setup, map custom fields and users, test the connector, and perform an initial sync.")