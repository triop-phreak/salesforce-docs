---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ec3464ede2f04df0a5a21d86146f75f9a652e37a2d6d40f507691b8512823fc
title: Apply Bulk Actions to Content Blocks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_cb_bulk_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_cb_bulk_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad6bc9f50d9fce7d042a2f6a929a4770729bc8f7226c7007251945e54461b85b
description: Select multiple B2C Commerce content blocks and apply targeting or scheduling rules to all of them at once. Bulk actions reduce the time required to manage seasonal campaigns and sitewide content updates.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Apply Bulk Actions to Content Blocks

Select multiple B2C Commerce content blocks and apply targeting or scheduling rules to all of them at once. Bulk actions reduce the time required to manage seasonal campaigns and sitewide content updates.

To apply bulk actions, your role includes the Manage\_All\_Libraries functional permission in the organization context, or Manage\_Site\_Library in the context of the site.

When you apply a targeting rule in bulk, the system applies the rule to each selected content block individually. If a content block already has a targeting rule, the bulk action replaces it. The operation processes each content block in a separate transaction, so some content blocks can succeed even if others fail.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Content Blocks**.
2. In the content block list, select the checkboxes next to the content blocks that you want to update.
    
    Select up to 10 content blocks at a time for bulk actions.
3. From the bulk actions menu, select the action you want to perform:
    - **Bulk Schedule**—set a common start and end date for all selected content blocks.
    - **Bulk Assign Campaign**—assign all selected content blocks to the same campaign or promotion.
    - **Bulk Assign Customer Group**—apply the same customer group targeting to all selected content blocks.
4. Configure the targeting details.
5. Click **Apply**.
    
    A summary shows how many content blocks the system updated successfully and any that failed. Review the details for any failures and retry those content blocks individually if needed.