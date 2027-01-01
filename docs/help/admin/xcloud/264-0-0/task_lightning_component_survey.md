---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6690d1d7c8a7a702329f8bcde7d339e5acfca0a594f96a8223ef19a89ef8214b
title: Add a Survey to Any Lightning Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_lightning_component_survey.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_lightning_component_survey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a8f9821dd0ac4748841f9ff11161a4917e703cd0c8d2bc58dc72a2f593619ea
description: Use the Surveys component to add surveys to object records that support Lightning components. Your users can respond to the survey from the record page. You can also add the Surveys component to Experience Cloud sites to gather responses from guest users.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Add a Survey to Any Lightning Record Page

Use the Surveys component to add surveys to object records that support Lightning components. Your users can respond to the survey from the record page. You can also add the Surveys component to Experience Cloud sites to gather responses from guest users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24113e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24113e73 ">To add the Surveys component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24113e73 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

Make sure to select an Experience Cloud site in Survey Settings before adding the Surveys component to Experience Cloud sites.

1. Open a record for an object to which you want to add the Surveys component.
2. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/sfm_gear_icon.png) and select **Edit Page**.
3. In the Lightning App Builder, drag the Surveys component to where you want it to appear on the page.
4. In the Surveys component properties, select the survey that you want to appear on the record page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note You can only select surveys that are active.
5. Save your work, and then click **Activate**.

After you embed surveys in Salesforce record pages or Experience Cloud sites, generate the internal or external invitation links from the Survey Builder.