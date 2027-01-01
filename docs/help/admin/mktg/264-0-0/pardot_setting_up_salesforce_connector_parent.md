---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f5543cc4c174d4d5910ece9f14b14b1a6fe87a10a718255107be8935c77bda1
title: Setting Up the Salesforce Connector for Business Units Purchased Before February 11, 2019
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_setting_up_salesforce_connector_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_setting_up_salesforce_connector_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d79a130e185a20303e6523de02530a7883c68f3058dde4e1e414ccd11611871
description: The Salesforce connector syncs prospect and opportunity data between Account Engagement and Salesforce. Account Engagement can sync with Salesforce Professional Edition and higher. If you purchased Account Engagement before February 11, 2019, follow these steps to install and configure the Salesforce connector.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Setting Up the Salesforce Connector for Business Units Purchased Before February 11, 2019

The Salesforce connector syncs prospect and opportunity data between Account Engagement and Salesforce. Account Engagement can sync with Salesforce Professional Edition and higher. If you purchased Account Engagement before February 11, 2019, follow these steps to install and configure the Salesforce connector.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_tip.png)

Tip Prefer a PDF? Download [these instructions](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/pardot_sf_connector_setup_implementation_guide.pdf).

- **[Considerations for Using the Salesforce Connector](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_considerations.htm&release=264.0.0&type=5)**  
    Before you set up or unpause your connector, review considerations such as syncing fields and prospects, mapping users, and other setup tasks.
- **[Considerations for Accounts That Allow Multiple Prospects with the Same Email Address](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_considerations_for_ampsea.htm&release=264.0.0&type=5)**  
    The most important aspect of the Salesforce sync is creating a one-to-one relationship between an Account Engagement prospect and a Salesforce lead, contact, or person account. The Salesforce connector uses CRM ID as the matching criteria for syncing in both directions in business units that allow multiple prospects with the same email address.
- **[Step 1: Install the Salesforce Connector (v1)](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_prework.htm&release=264.0.0&type=5)**  
    After you install the AppExchange package, make sure that your connector user has the appropriate permissions. Then create the connector in Account Engagement. This process applies only to version 1 of the Salesforce connector.
- **[Step 2: Configure Salesforce for the Salesforce Connector](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_configure_salesforce_parent.htm&release=264.0.0&type=5)**  
    During configuration, a Salesforce admin can map custom fields, add Account Engagement components to page layouts, and grant data access to users.
- **[Step 3: Configure Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_v1_pardot_configure.htm&release=264.0.0&type=5)**  
    An Account Engagement admin can map custom fields and users, test the connector, and perform an initial prospect sync.