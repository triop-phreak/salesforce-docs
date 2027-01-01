---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dd53c7d428b284af3c32f3c3436566c245f9d4f36431795d927cf5dfcdcc50e
title: View and Edit Content Deliveries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/content_delivery_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.content_delivery_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acf88886e7109a933cb838696f2bf3546a400ab4fe8daf5d6a74c59991caed45
description: On the Content Deliveries related list or the Content Deliveries list page, click the name of a content delivery to open the detail page.
products:
  - Experiences
release: "264"
---
# View and Edit Content Deliveries

On the Content Deliveries related list or the Content Deliveries list page, click the name of a content delivery to open the detail page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>All</strong> Editions except <strong>Database.com</strong></p>
              <p style="margin-bottom:0;">Salesforce CRM Content
                available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59124e87">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59124e87 ">To view the delivery detail page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59124e87 ">
              <p>Access to the associated content details page in Salesforce CRM Content
              </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Access to the record associated with the content delivery</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59124e87 ">To edit, expire, or delete a content delivery:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59124e87 ">
              <p>Owner of the record </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Modify all Data</p>
            </td>

          </tr>
        </tbody>
      </table>

- View Content Delivery Details
    
    The delivery detail page provides all the information associated with a content delivery, including the number of times the delivery has been viewed, and the delivery settings. The URL providing access to the content delivery is visible only if you have access to the content or to a record associated with the content, or are the content delivery owner. For a description of each field, see [Content Delivery Fields](https://help.salesforce.com/s/articleView?id=experience.content_delivery_fields.htm&type=5&language=en_US).
- Edit Content Delivery Details
    
    Click **Expire Now** to immediately remove access to the content delivery. Click **Edit** to modify details such as the delivery methods, expiration date, or the record the delivery is associated with. For a description of each field, see [Content Delivery Fields](https://help.salesforce.com/s/articleView?id=experience.content_delivery_fields.htm&type=5&language=en_US).
- Delete Content Deliveries
- Click **Delete** to remove access to the content delivery and delete the delivery record from Salesforce. Salesforce CRM Content users cannot delete files that are associated with a content delivery until the content delivery is deleted.
- Track Content Deliveries
    
    Each time a content delivery's URL is opened, Salesforce records the event as a view. The Views related list on the content delivery detail page lists every view associated with the delivery. Information about the view includes the date and time, whether the view was by an internal (Salesforce) user, and whether the view included a download. If the content delivery provided the ability to download the file in its original file format or as a PDF file, the File Downloaded flag indicates that a download occurred, but you cannot distinguish between file types.