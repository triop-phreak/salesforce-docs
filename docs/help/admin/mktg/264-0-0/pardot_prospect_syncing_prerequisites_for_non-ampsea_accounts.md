---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1083c1c8086db29c858285646953d35383649d1b7068f63d3cd7ba90bf369572
title: Syncing Prerequisites for Accounts That Don’t Allow Multiple Prospects with the Same Email Address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_prospect_syncing_prerequisites_for_non-ampsea_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_syncing_prerequisites_for_non-ampsea_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9966bff7ed15432bba491ad4bdaa91eb1ce5f3710e8502937bd8d11afd9dcc25
description: Syncing a prospect to Salesforce requires a corresponding Salesforce record or the prospect must be assigned in Account Engagement. If your business unit doesn’t allow multiple prospects with the same email address, prospects sync to Salesforce records with matching email addresses.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Syncing Prerequisites for Accounts That Don’t Allow Multiple Prospects with the Same Email Address

Syncing a prospect to Salesforce requires a corresponding Salesforce record or the prospect must be assigned in Account Engagement. If your business unit doesn’t allow multiple prospects with the same email address, prospects sync to Salesforce records with matching email addresses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

If a prospect has an email address that matches the email address of a record in Salesforce, the two records can sync. These prospects require an assigned user in Account Engagement to sync. Prospects flagged **Do not sync with CRM** don’t sync to Salesforce.

If a prospect has an assigned user but Salesforce doesn’t have a record with a matching email address, a record is created in Salesforce. Unless you’re using Active Assignment Rules in Salesforce, the prospect must be assigned to a user in Account Engagement to create a record in Salesforce.