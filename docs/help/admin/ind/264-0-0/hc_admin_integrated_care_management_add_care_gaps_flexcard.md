---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf726a9f7b9ca4018d5c9c8cc746027bea483b2e0279a1754a80cbf30ef34de2
title: Add the Care Gaps Flexcard to the Patient Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_add_care_gaps_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_add_care_gaps_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b2f76589ff0a99a9d3ede03bc2e0e3b16d4c62b4a337ee920dba7aaae6727d1
description: Enable care managers to identify and update care gaps by adding the HealthCloudCareManagementCareGapManager Flexcard to the patient (person account) record page.
products:
  - Health
release: "264"
---
# Add the Care Gaps Flexcard to the Patient Record Page

Enable care managers to identify and update care gaps by adding the HealthCloudCareManagementCareGapManager Flexcard to the patient (person account) record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d170947e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170947e66 ">To modify pages</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170947e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

While you can place this Flexcard on any person account record page, we recommend using the Patient page.

1. Open a person account record page in the Lightning App builder.
2. Place the Flexcard component at an appropriate spot on your page layout.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip Create a dedicated tab on your page for this FlexCard and place it inside that tab.
3. Select the Flexcard component you placed on the page.
4. In the component properties pane, find and select HealthCloudCareManagementCareGapManager in the Flexcard Name field.
5. Save and activate the page.