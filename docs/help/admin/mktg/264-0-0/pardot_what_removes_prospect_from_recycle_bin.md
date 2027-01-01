---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 430199232d9245ca5aedaa26249697491403a92d7b79bf8b0912482432ef99e1
title: Remove a Prospect from the Recycle Bin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_what_removes_prospect_from_recycle_bin.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_what_removes_prospect_from_recycle_bin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96e7641ec91d6a6d8d8e4b37211cbd80790ae5531817c811ec7b6e7b08fb93fc
description: When a prospect is deleted, the record is moved to the recycle bin. From the recycle bin, you can either permanently delete or restore the prospect. Certain activities that either you or the system initiates can also restore a prospect.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Remove a Prospect from the Recycle Bin

When a prospect is deleted, the record is moved to the recycle bin. From the recycle bin, you can either permanently delete or restore the prospect. Certain activities that either you or the system initiates can also restore a prospect.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

Restore a deleted prospect record manually by clicking **Undelete**. To undelete a prospect record with a matching CRM ID or email address during import, select **Undelete matching prospects found in the recycle bin during this import**.

These situations undelete prospects.

- If your account does not allow multiple prospects with the same email address, and you manually add a prospect with the same email address as a deleted prospect.
- If your account does not allow multiple prospects with the same email address, and a deleted prospect submits a form with the same email address.
- If your account allows multiple prospects with the same email address and a visitor cookied as a deleted prospect submits a form, the prospect is undeleted. If the visitor’s cookie doesn’t match a deleted prospect, then the activity is attributed to the most recently active prospect with the same email address.