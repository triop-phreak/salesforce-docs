---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 155497da2b98990dceaaf92aa66a65f664c1005cf533242f64c87fff6634dad4
title: Add Publish Button to Product Designer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620_outbound/add_publish_button.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/add_publish_button.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 202f17e4b8865f7f2a31b9f88df31e2c542e4f84032ccd887b9295b91724076c
products:
  - Communications
---
# Add Publish Button to Product Designer

Ensure that the user is assigned with a permission set that has the custom permission `TMF 620 Outbound` added.
See [Custom Permission Set and Product Publish Event](https://developer.salesforce.com/docs/comms/guides/TMF620_outbound/product_publish_event.md).

Perform the following steps to add publish button to the product designer view.

1. Click **your name**. Click **Switch to Lightning Experience**.
2. From Setup, in the Quick Find box, enter App Builder in the Quick Find box, then select **Lightning App Builder**.
3. Select Edit option under Actions for the `Default Product Console Record Page`.
4. Click **Page > Highlights Panel**. Click **Add Action** button.
5. Select `Publish` under Quick actions as Actions.
   ![publish](https://developer.salesforce.com/media/publish.png "publish")
6. Click **+ Add filter** under Set Action Visibility. Select `Advanced` as the Filter Type.
7. Click **Select** under Field. Select **Permissions > Custom Permission > TMF_620_Outbound** (API name of the custom permission) as the Field.
   ![620_out](https://developer.salesforce.com/media/620_out.png "620_out")
8. Click **Done** to save the changes.
9. Save the changes to the `Default Product Console Record Page page`.

**note:** If your not able to click on Edit Product Console Record Page, go to the Product Console and click on any Product. Click on setup icon and select Edit Page option. Continue the steps mentioned above.
