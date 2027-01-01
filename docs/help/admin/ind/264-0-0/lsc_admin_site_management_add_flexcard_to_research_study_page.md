---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59b99af3f9c6d758eb685582aa07cc9aeebfac5d5a06f2326f64997e54ed3679
title: Add Flexcard to the Research Study Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_add_flexcard_to_research_study_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_add_flexcard_to_research_study_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81e472838e0954c9013e229a3d45322d72f164f4f4f42e4bc0a89d5fc5b7f2af
description: To enable study managers to view assessment details, add the SiteManagementAssessmentDataVisualization Flexcard to the Research Study page.
products:
  - Life Sciences
release: "264"
---
# Add Flexcard to the Research Study Page

To enable study managers to view assessment details, add the SiteManagementAssessmentDataVisualization Flexcard to the Research Study page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d219228e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d219228e55 ">To create a default Criteria-Based Search and Filter
              configuration:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219228e55 ">
              <p>Health Cloud Starter</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio Admin</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Research Studies**.
2. Open a research study record.
3. Click **Setup**, and select **Edit Page**.
4. Place the Flexcard component in a suitable spot on the page layout.
    
    We recommend that you create a dedicated tab on your page for this Flexcard and place it inside that tab.
5. Select the Flexcard component that you placed on the page.
6. In the component properties panel, select the **SiteManagementAssessmentDataVisualization** Flexcard.
7. Save your work and activate the page, if needed.

#### See Also

- [_Salesforce Trailhead_: Add a FlexCard to a Lightning Page](https://trailhead.salesforce.com/content/learn/modules/omnistudio-flexcards-building-and-publishing/activate-and-publish-flexcards#add-a-flexcard-to-a-lightning-page)