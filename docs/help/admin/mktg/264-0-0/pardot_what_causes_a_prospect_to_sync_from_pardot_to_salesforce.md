---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 559435edc2ff982d9b5a7f4950d266a63086c6bfa68ce5d57cb056366d98af7a
title: What Causes a Prospect to Sync from Account Engagement to Salesforce?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_what_causes_a_prospect_to_sync_from_pardot_to_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_what_causes_a_prospect_to_sync_from_pardot_to_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3249af21728a807a8e8b6d012ee8a0350e31aea692f4cc39bffecc139827d45f
description: For a prospect to sync to Salesforce, the prospect record must meet the prerequisites and then an activity must trigger the sync.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# What Causes a Prospect to Sync from Account Engagement to Salesforce?

For a prospect to sync to Salesforce, the prospect record must meet the prerequisites and then an activity must trigger the sync.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

- **[Syncing Prerequisites for Accounts That Don’t Allow Multiple Prospects with the Same Email Address](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_syncing_prerequisites_for_non-ampsea_accounts.htm&release=264.0.0&type=5)**  
    Syncing a prospect to Salesforce requires a corresponding Salesforce record or the prospect must be assigned in Account Engagement. If your business unit doesn’t allow multiple prospects with the same email address, prospects sync to Salesforce records with matching email addresses.
- **[Syncing Prerequisites for Accounts That Allow Multiple Prospects with the Same Email Address](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_syncing_prerequisites_for_ampsea_accounts.htm&release=264.0.0&type=5)**  
    Syncing a prospect to Salesforce requires a corresponding Salesforce record or the prospect must be assigned to a user in Account Engagement. If your business unit allows multiple prospects with the same email address, prospects sync to Salesforce records with matching CRM IDs (lead or contact ID).
- **[Activities That Trigger a Sync](https://help.salesforce.com/s/articleView?id=mktg.pardot_activities_that_trigger_a_sync_from_pardot_to_salesforce.htm&release=264.0.0&type=5)**  
    Some prospect, user, and system activities trigger prospects to sync from Account Engagement to Salesforce.
- **[Activities That Don’t Trigger a Sync](https://help.salesforce.com/s/articleView?id=mktg.pardot_activities_that-dont_trigger_a_sync_from_pardot_to_salesforce.htm&release=264.0.0&type=5)**  
    Some prospect activities don’t trigger a sync from Account Engagement to Salesforce.
- **[What Causes a Prospect to Sync from Salesforce to Account Engagement?](https://help.salesforce.com/s/articleView?id=mktg.pardot_what_causes_prospects_to_sync_from_salesforce_to_pardot.htm&release=264.0.0&type=5)**  
    Some lead and contact activities trigger a sync from Salesforce to Account Engagement.
- **[Prospect Field Sync Behavior](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_field_sync_behavior.htm&release=264.0.0&type=5)**  
    For most fields, admins can set sync behavior to control whether a field can be updated in Account Engagement, Salesforce or both.