---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ec04a0a5606fde605e9e4f55541cc741bb39d6f1e33a66e3a819b332e9233a3
title: Create a Badge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/badge_creating.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.badge_creating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 549eb0c6635a2f235078bbfaea2e78156a7dc5db4432b35cf1957c8fb1dec3ef
description: Create custom badges to recognize and thank your coworkers.
products:
  - Sales Cloud
release: "264"
---
# Create a Badge

Create custom badges to recognize and thank your coworkers.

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
              <p style="margin-bottom:0;"><strong>WDC</strong> is available for existing WDC customers in <strong>Professional Edition</strong>,
                <strong>Enterprise Edition</strong>, <strong>Performance Edition</strong>, <strong>Unlimited Edition</strong>, and
                <strong>Developer Edition</strong>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_important.png)

Important Starting in Spring ’22, WDC isn’t available to new Salesforce customers. For existing customers, WDC features and records from Badges, Skills, and Thanks aren’t affected and will remain available in the application beyond Spring ’22. WDC Goals, Coaching, Feedback, Performance, and Rewards features won’t appear in the application anymore, and records created previously will no longer be accessible.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note On May 1, 2020, we rebranded this suite. It's now called WDC.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19730e87">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19730e87 ">To view the Badges tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19730e87 ">No additional user permission needed</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19730e87 ">To build a badge:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19730e87 ">
              <ul>
                <li>Create on Documents</li>

                <li>The Restrict Custom Badge Creator setting is disabled by default. If the
                  setting is enabled, users need the Create Custom Badge Definitions
                  permission.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Click the Badges tab.
    
    If the Badges tab isn’t displayed, click ![All tabs icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/tab_plus_icon.png) to the right of your current tabs and select it from the All Tabs page.
2. Click **New**.
3. Enter a name and description for the badge, add a badge image, and optionally assign badge limits.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
    
    Note
    
    - Badges can’t be transferred from a sandbox organization to a production organization.
    - You can limit access to badge records with the Access related list, but badge images are externally available.
    
     
    | Badge Field | Description |
    | --- | --- |
    | Badge Name | The name of the badge. |
    | Active | Indicates that the badge is active and available to give. This setting is enabled by default. |
    | Owner Name | The name of the badge owner. |
    | Company Badge | Select to make this badge a company badge. Only users with the Chatter moderator permission can create and edit company badges. Company badges enable all users to give the badge. |
    | Description | A description that explains the significance of the badge. |
    | Image URL | A visual representation of the badge. Click the image field to select a picture from a directory on your computer. Badge images are stored at 128 x 128 pixels and are externally available. |
    | Limit Number | The number of badges that are available. This can be per user or across all users. The default value is unlimited badges. |
    | Limit Start Date | Indicates when the system begins to count the number of badges used. The default value is the date the badge is created. |
    | Limit Type | Select Per User to have Limit Number apply to each user. Select Per Company to have Limit Number apply to the entire organization. |
4. Click **Save**.

Access for custom badges is set to all internal users by default. To change the access to a custom badge, go to the badge detail page and click **Edit List** on the Access related list.

#### See Also

- [Thank Coworkers](https://help.salesforce.com/s/articleView?id=sales.recognition_overview.htm&release=264.0.0&type=5 "Thank your coworkers by posting badges to their Chatter feed.")
- [Configure Access to Thanks Badges](https://help.salesforce.com/s/articleView?id=sales.workcom_thanks_access.htm&release=264.0.0&type=5 "Configure access to a thanks badge using its Access related list.")