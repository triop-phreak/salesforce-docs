---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b81f7bcf3845029520c3f8a42be2e50b10454a79fc896722011ba894ba61175
title: Prevent a Prospect from Syncing with Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_prospect_syncing_prevent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_syncing_prevent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 275d2feddaf57480861da9c7b855f54c9cd0d7a42efa65e5c6a44a80ed2ae5d0
description: You have a few options for keeping a prospect from syncing with Salesforce.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Prevent a Prospect from Syncing with Salesforce

You have a few options for keeping a prospect from syncing with Salesforce.

If Salesforce doesn’t have a record with the same email address as the prospect record, don’t assign the prospect in Account Engagement. Unassigned prospects don’t sync when there isn’t a matching record in Salesforce.

To stop prospect records from syncing with Salesforce records that have a matching email address, disable CRM syncing. To disable CRM syncing for an individual prospect, navigate to the prospect’s record and click **Disable CRM Syncing**. To disable CRM syncing for multiple prospects, set up an automation rule that targets the prospects, and select the **Do not sync with CRM** action.

Disabling syncing sets the prospect’s CRM lead or contact ID to \[\[crm\_ignore\_prospect\]\]. Prospects with disabled CRM syncing have a gray exclamation icon next to their name on the prospect record.