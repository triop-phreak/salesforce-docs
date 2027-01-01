---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9c8b05b8a5509ea2018e06126cf447befd989e356f3d41474084af217eed0a0
title: How Does Account Engagement Handle Deleted Leads and Contacts?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_crm_deleted.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_crm_deleted.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b09c90a4e690a872d83a2212feb5d51c1f33d2effe43cca8eb524a47b07690b7
description: When a synced lead or contact is deleted in Salesforce, it’s flagged as [[crm_deleted]] and sent to the Account Engagement recycle bin. Account Engagement doesn’t recreate the lead or contact in Salesforce, but some actions can remove the flag.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# How Does Account Engagement Handle Deleted Leads and Contacts?

When a synced lead or contact is deleted in Salesforce, it’s flagged as \[\[crm\_deleted\]\] and sent to the Account Engagement recycle bin. Account Engagement doesn’t recreate the lead or contact in Salesforce, but some actions can remove the flag.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

These actions remove the \[\[crm\_deleted\]\] flag and make the prospect eligible for syncing:

- Creating a record with the same email address in Salesforce if **Automatically create prospects in Pardot if they are created as a Lead or Contact in Salesforce** is selected (only in accounts that don’t allow multiple prospects with the same email address).
- Using one of these Salesforce functions: Send to Pardot, Send Pardot Email, Add to Pardot List, or Send Engage Email. In business units that allow multiple prospects with the same email address, the Send to Pardot button doesn’t clear the \[\[crm\_deleted\]\] flag. Instead, it creates a prospect record.
- Creating an automation rule with an action to Allow Deleted CRM Lead or Allow Deleted Lead or Contact to be Recreated in Salesforce.