---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 384c9267d2cd6e1dfed0cde830a10f0c599a9fea64a48c42ca4da3473a34ad2f
title: Set the ShareProductImage Custom Setting for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_shareproductimage_custom_setting_for_vlocity_insurance_and_vlocity_health.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_shareproductimage_custom_setting_for_vlocity_insurance_and_vlocity_health.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed080561d690762f9e896c5598f860045f3584292e915a35b42965b842c81c45
description: You can turn on the ShareProductImage custom setting to support product image sharing.
products:
  - Insurance
release: "264"
---
# Set the ShareProductImage Custom Setting for Insurance

You can turn on the ShareProductImage custom setting to support product image sharing.

1. From **Setup**, in the **Quick Find** box, enter Custom Settings, and then select **Custom Settings**.
2. Click **Manage** next to **Trigger Setup**.
3. Click **Edit** next to **ContentDocumentLink.ShareProductImage**.
4. Verify that the **Trigger On** checkbox is selected.
    
    If it isn't selected, select it and then click **Save**.
5. If the **ContentDocumentLink.ShareProductImage** trigger does not exist:
    1. Click **New** on the **Trigger Setup** page.
    2. For **Name**, enter ContentDocumentLink.ShareProductImage.
    3. Select the **Trigger On** checkbox.
    4. Save the trigger.

Head back to the manual post-upgrade steps and complete the next task in the list.