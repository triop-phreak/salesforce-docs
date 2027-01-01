---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c43e762d32e69f49e217227b4ffc5ef6178e7d7bfbe342645d01385bb624a72
title: Use the Recycle Bin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_admin_recycle_bin.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_recycle_bin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1354c313eb1c7517fc63cb59cc4c105845375fd8bf3ccd94bf4160cbd1750c7f
description: When you delete an asset, it isn’t deleted. Instead, it’s moved to the recycle bin. You can restore most assets from the recycle bin. You can’t empty the recycle bin.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Use the Recycle Bin

When you delete an asset, it isn’t deleted. Instead, it’s moved to the recycle bin. You can restore most assets from the recycle bin. You can’t empty the recycle bin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

When moving items to the recycle bin, keep the following considerations in mind.

- Items in the recycle bin don’t count toward usage limits.
- If you delete a campaign, the prospects associated with the campaign remain in the system tagged with the deleted campaign. You get a warning if elements associated with the campaign, such as lists, rules, and landing pages, are in use. You can then delete the assets or associate them with another campaign.
- Admins can permanently delete prospects from the recycle bin.
- A deleted prospect is restored when the Salesforce record it’s syncing with is undeleted. When you permanently delete a prospect, you must delete associated leads and contacts in Salesforce.
- Opportunity and Prospect Account custom fields are deleted permanently and don’t appear in the recycle bin. You must manually re-create the field. To recover field values, run a full sync with Salesforce.
- Content files are deleted permanently and can’t be restored, even though they appear in the recycle bin.
- Tags are deleted permanently and don’t appear in the recycle bin.

1. Open the recycle bin.
    - In Account Engagement, select **Admin** | **Recycle Bin**.
    - In the Lightning app, on the **Account Engagement Settings** tab, select **Recycle Bin**.
2. On the Recycle Bins page, select a module, such as Lists, that has the items that you want to restore.
3. On the module details page, to restore a single item, click the gear icon in the Actions column, and select **Undelete**.
4. To restore multiple items, select the box next to each item you want to restore and, from the dropdown menu under the table, select **Undelete** and then click **Go**.

#### See Also

- [Remove a Prospect from the Recycle Bin](https://help.salesforce.com/s/articleView?id=mktg.pardot_what_removes_prospect_from_recycle_bin.htm&release=264.0.0&type=5 "When a prospect is deleted, the record is moved to the recycle bin. From the recycle bin, you can either permanently delete or restore the prospect. Certain activities that either you or the system initiates can also restore a prospect.")
- [Permanently Delete Prospects](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_prospects_permanently_delete.htm&release=264.0.0&type=5 "To permanently delete prospects from Account Engagement, go to the recycle bin.")