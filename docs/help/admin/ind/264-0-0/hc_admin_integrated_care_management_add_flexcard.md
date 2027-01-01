---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27f3343bb79fdc0e62189e73511f4338225754a1acf2f2af51c26769724e27e9
title: Add the Care Plan Interface to Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_add_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_add_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07d311b24539925cbed33ff641f55837ac1f55c5e001851ddaefb9acba17ed02
description: To give your users quick access to care plans, add the IndustriesHCCarePlanManager Omnistudio Flexcard to the person account, case, or clinical service request record pages. Flexcards display contextual information in an at-a-glance format and provide access to relevant tasks for the displayed data.
products:
  - Health
release: "264"
---
# Add the Care Plan Interface to Record Pages

To give your users quick access to care plans, add the `IndustriesHCCarePlanManager` Omnistudio Flexcard to the person account, case, or clinical service request record pages. Flexcards display contextual information in an at-a-glance format and provide access to relevant tasks for the displayed data.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67967e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67967e72 ">To modify pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67967e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Open a person account, case, or clinical service request record page in the Lightning App builder.
2. Place the Flexcard component at an appropriate spot on your page layout.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip We recommend you create a dedicated tab on your page for this Flexcard and place it inside that tab.
3. Select the Flexcard component you placed on the page.
4. In the component properties pane, enter IndustriesHCCarePlanManager in the **Flexcard Name** field.
5. In the **Decision Table Name** field, enter the API name of your response recommendations decision table.
6. Save and activate the page.