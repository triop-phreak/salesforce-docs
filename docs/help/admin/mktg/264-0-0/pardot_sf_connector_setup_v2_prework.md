---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2a3d99fabb4ef8b55fc837023e2c75ac7e2ad226e648af7816baca3992f41e2
title: Before You Begin Salesforce Connector v2 Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_v2_prework.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_v2_prework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92c6e0faa142ff6327683e3996b0c2fd347061cbc84e3b630c6ace9880485528
description: Before you set up Salesforce connector v2, review considerations and choose which sync method to use.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Before You Begin Salesforce Connector v2 Setup

Before you set up Salesforce connector v2, review considerations and choose which sync method to use.

- **[Considerations for Using the Salesforce Connector](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_considerations.htm&release=264.0.0&type=5)**  
    Before you set up or unpause your connector, review considerations such as syncing fields and prospects, mapping users, and other setup tasks.
- **[Considerations for Accounts That Allow Multiple Prospects with the Same Email Address](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_considerations_for_ampsea.htm&release=264.0.0&type=5)**  
    The most important aspect of the Salesforce sync is creating a one-to-one relationship between an Account Engagement prospect and a Salesforce lead, contact, or person account. The Salesforce connector uses CRM ID as the matching criteria for syncing in both directions in business units that allow multiple prospects with the same email address.
- **[Choose a Sync Method](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_sync_needs_parent.htm&release=264.0.0&type=5)**  
    When the integration user is set as the connector user, the connector syncs all records for objects that sync between Account Engagement and Salesforce. If you want to sync a subset of records, use Marketing Data Sharing to select the records to sync. Use the included integration user, or configure your own connector user.
- **[Marketing Data Sharing](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_selective_sync_parent.htm&release=264.0.0&type=5)**  
    Use Marketing Data Sharing to create rules for syncing a subset of leads, contacts, opportunities, and custom objects.

#### See Also

- [Salesforce Connector v2 Setup](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_v2_setup_main.htm&release=264.0.0&type=5 "Connector setup is split into three main steps: install and enable Account Engagement, configure Salesforce, and then configure Account Engagement.")