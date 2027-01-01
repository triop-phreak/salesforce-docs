---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9d073685e81c4038cef0ea140dd76a1c6c1477956bb275932a55cb8c2a17326
title: Add Topics to Survey Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_lightning_component_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_lightning_component_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b2af3c6c1c1d47c685347264ede408c541cd9ffc8b50bf4ae8af38f5020c140
description: Use the Topics component to add themes to Survey, Survey Question, Survey Question Choice, and Survey Question Response records. You can analyze trending topics and learn how different areas of your business are performing in the Topic Analysis dashboard in Customer Lifecycle Analytics.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Add Topics to Survey Records

Use the Topics component to add themes to Survey, Survey Question, Survey Question Choice, and Survey Question Response records. You can analyze trending topics and learn how different areas of your business are performing in the Topic Analysis dashboard in Customer Lifecycle Analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22047e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22047e73 ">To enable Topics and add the Topics component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22047e73 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

Enable Topics for Survey objects and then add the Topics component to the record pages.

1. From Setup, enter Topics for Objects in the Quick Find box, and select **Topics for Objects**.
2. Select the Survey objects one at a time.
3. Select **Enable Topics**.
4. Save your changes.
5. Open a record of any Survey object to which you want to add the Topics component.
6. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/sfm_gear_icon.png) and select **Edit Page**.
7. In the Lightning App Builder, drag the Topics component to where you want it to appear on the page.
8. Configure the Topics component properties.
9. Save your changes and then click **Activate**.