---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c43b0cabbf472b871f1206f5fdc2575bb3e393cf012f944ceb7695e7788dd0d
title: Add MCG-Related Components to Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_add_mcg_components_to_record_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_add_mcg_components_to_record_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: debc06b85536b966b5c01fc89841b4601858bd56dfa20c33aa7458da7aa0c77d
description: To enable care managers to administer MCG assessments and create care plans from completed assessments, place the Assessment component and care plan interface on record pages. To track the history of an MCG assessment, place the Assessment history component on the assessment record page.
products:
  - Health
release: "264"
---
# Add MCG-Related Components to Record Pages

To enable care managers to administer MCG assessments and create care plans from completed assessments, place the Assessment component and care plan interface on record pages. To track the history of an MCG assessment, place the Assessment history component on the assessment record page.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86872e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86872e66 ">To modify pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86872e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Place the Assessment component on the account, case, or clinical service request record page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note MCG assessments aren’t available on the Assessment component for Care Plan Activity and home pages.
    
    1. Open a person account, case, or clinical service request record page in Lightning App Builder.
    2. Add a custom tab labeled Assessments for the Assessment component.
    3. Drag the Assessment component to the new Assessments tab.
    4. Select the Assessment and Assessment Envelope fields to display on the Assessment card. The Assessment component supports standard fields only, not custom fields.
    5. Select the OmniProcess fields to display on the Assessment card.
    6. In the External Assessment Integration field, enter the developer name of the MCG integration definition you created.
    7. Save your changes and activate the page.
2. Place the care plan interface on the person account, case, or clinical service request record page.
    1. Open a person account, case, or clinical service request record page in Lightning App Builder.
    2. Place the Flexcard component at an appropriate spot on your page layout.
    3. Select the Flexcard component you placed on the page.
    4. In the component properties pane, find and select **IndustriesHcCarePlanManager** in the Flexcard Name field.
    5. In the Integration Definition field, enter the developer name of the MCG integration definition you created.
    6. To set the default value as MCG Assessments for the **Search Assessments In** dropdown in the care plan creation and update workflows, select **Set MCG Assessments as the default value for Search Assessments**.
    7. Save and activate the page.
3. Place the Assessment History component on the assessment record page.
    1. Open an assessment record page in Lightning App Builder.
    2. Place the Flexcard component on your page layout.
    3. Select the Flexcard component you placed on the page.
    4. In the component properties pane, find and select **DiscoveryFrameworkAssessmentHistory** in the Flexcard Name field.
    5. In the Integration Definition field, enter the developer name of the MCG integration definition you created.
    6. Save and activate the page.

Integrated Care Management is now connected to the MCG system. Your users can access industry standard assessments and care guidelines, and create care plans informed by MCG.

#### See Also

- [_Salesforce Help:_Add the Assessment Component to Record Pages](https://help.salesforce.com/s/articleView?id=ind.add_assessment_component_to_patient_page.htm&type=5&language=en_US)
- [_Salesforce Help:_Add the Care Plan Interface to Record Pages](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_add_flexcard.htm&type=5&language=en_US)
- [_Salesforce Help:_Get to Know the Assessment History OmniStudio Components](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_omnistudio_components_assessment_history.htm&type=5&language=en_US)
- [_Salesforce Help:_Set Up Your Org for MCG Assessments and Care Guidelines](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_mcg_setup.htm&type=5&language=en_US)