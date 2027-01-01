---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8dda60589ff0b54c43c6f6cbf3e8283caae7d677435daf20b0e659c9ea681061
title: Create an Email Test List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_create_email_test_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_create_email_test_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e00e643baa6d9d9c5b2259fda7459b1fcb0910b55788e0ae9c77199f1fe6c550
description: Use test lists to send your team the email that you’re working on before sending it to prospects. You can see how your merge fields populate and ensure that links are rewritten properly.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create an Email Test List

Use test lists to send your team the email that you’re working on before sending it to prospects. You can see how your merge fields populate and ensure that links are rewritten properly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32463e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32463e56 ">To create and send to email test lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32463e56 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32463e56 ">To create test prospects from the user table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32463e56 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Lists page.
    - In Account Engagement, select **Marketing** | **Segmentation** | **Lists**.
    - In the Lightning app, select **Prospects**, and then **Segmentation** | **Segmentation Lists**.
2. Click **Add List**.
3. Complete the required fields, and select **Email Test List**.
    
    We recommend you name your list something obvious such as “Internal Test List.”
4. Click **Create List**.
5. Open the Users page. Select **Admin** (**Account Engagement Settings** in the Lightning app), and then **User Management** | **Users**.
6. Select the users for your test list.
    
    You can include up to 100 recipients in a test list, however you can’t add regular prospects to a test list. Account Engagement creates a test prospect for each user that you add to the test list.
7. From the table action dropdown menu, select **Create prospect and add to test list**.
8. In the dropdown menu that appears, select a test list and click **Go**.

After you create a test list, you can send to it from the Testing tab of the classic email builder.