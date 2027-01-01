---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d19e7c321c6069c4b09f6038b0fc4719daac654c39b44f1104b78b9c07f53fab
title: Connecting Account Engagement and Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_salesforce_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_salesforce_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c38850729a2a1cb11e1e2d0320c98c70acd6ec607288dbf383773ee507674bb
description: To share data across systems, set up the Salesforce connector.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Connecting Account Engagement and Salesforce

To share data across systems, set up the Salesforce connector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

- **[Designate an Admin for Marketing Setup Tasks](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_marketing_admin.htm&release=264.0.0&type=5)**  
    Setup and feature configuration often requires both a Salesforce admin and an Account Engagement admin. To bypass the need for multiple admins, you can create a custom permission set in Salesforce to delegate Account Engagement tasks to a marketing admin. This custom permission set grants access to all the nodes in Marketing Setup without granting full access to Salesforce Setup.
- **[Syncing Prospects](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_syncing_between_pardot_and_salesforce.htm&release=264.0.0&type=5)**  
    When syncing prospects between Account Engagement and Salesforce, changes to prospect records are pushed to Salesforce, and information from Salesforce records is pulled into the corresponding fields on prospect records. Syncing occurs every 2–4 minutes.
- **[What Salesforce Data Is Available in Account Engagement?](https://help.salesforce.com/s/articleView?id=mktg.pardot_lightning_understanding_data.htm&release=264.0.0&type=5)**  
    Account Engagement and Salesforce have different authorization and sharing models. Data is shared through the Salesforce connector via the connector user, so Account Engagement can show any data that the connector user has access to. Because of how the systems connect, you can assume that Account Engagement users have at least as much access to Salesforce data as the connector user.
- **[Account Engagement and Salesforce API Usage](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_understanding.htm&release=264.0.0&type=5)**  
    The Salesforce connector makes it possible to share data between the platforms using an API.
- **[Find Your Salesforce Connector Version](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_find_version.htm&release=264.0.0&type=5)**  
    Before you begin connector setup, determine which connector version you have.
- **[Considerations for Upgrading to v2 of the Salesforce Connector](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_v2_upgrade_connector_parent.htm&release=264.0.0&type=5)**  
    Version 2 of the Salesforce connector offers improvements, like on-demand metadata sync, Business Unit Switcher, and the integration user. Before you upgrade, familiarize yourself with the changes from v1 to v2.
- **[Setting Up a Salesforce Connector for Business Units Purchased After February 11, 2019](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_v2_parent.htm&release=264.0.0&type=5)**  
    For business units purchased after February 11, 2019, only a Salesforce admin can install and enable Account Engagement. To complete setup, the Salesforce admin appoints an Account Engagement admin who can configure Account Engagement. These admins can be different users. Review prerequisites before you begin.
- **[Setting Up the Salesforce Connector for Business Units Purchased Before February 11, 2019](https://help.salesforce.com/s/articleView?id=mktg.pardot_setting_up_salesforce_connector_parent.htm&release=264.0.0&type=5)**  
    The Salesforce connector syncs prospect and opportunity data between Account Engagement and Salesforce. Account Engagement can sync with Salesforce Professional Edition and higher. If you purchased Account Engagement before February 11, 2019, follow these steps to install and configure the Salesforce connector.
- **[Best Practices for the Salesforce Connector](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_optional.htm&release=264.0.0&type=5)**  
    Although not critical to a successful connector setup, these references and tasks can help you make the most out of your Salesforce connector implementation.
- **[Managing Multiple Business Units](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_pbus_parent.htm&release=264.0.0&type=5)**  
    Whether your enterprise has marketing goals based on geography or product lines, help each division focus on their own unique marketing objectives using multiple Account Engagement business units. Prospects and marketing assets are partitioned by business unit, so your divisions can market independently and still get a global view with B2B Marketing Analytics.
- **[Account Engagement Sandboxes](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_sandbox_parent.htm&release=264.0.0&type=5)**  
    Test new features, integrations, and other high-stakes changes with an Account Engagement sandbox. Sandboxes are isolated test environments so you can make sure everything is working as expected before pushing changes to your production org.
- **[Opportunity Syncing with Salesforce](https://help.salesforce.com/s/articleView?id=mktg.pardot_opportunity_syncing.htm&release=264.0.0&type=5)**  
    A Salesforce opportunity tracks pending or actual revenue from a sale. After you set up the Salesforce connector, your Salesforce opportunities become available in Account Engagement for ROI reporting. This feature is available as part of the connector, and doesn’t have to be enabled.
- **[Person Account Syncing with Salesforce](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_person_accounts_parent.htm&release=264.0.0&type=5)**  
    Account Engagement can sync with Salesforce person accounts.
- **[Custom Object Syncing with Salesforce](https://help.salesforce.com/s/articleView?id=mktg.pardot_custom_object_parent.htm&release=264.0.0&type=5)**  
    You can run automations around custom Salesforce objects that are related to a prospect record through a prospect ID. To tie a custom Salesforce object to a prospect ID, link the object to a contact, lead, or account record.