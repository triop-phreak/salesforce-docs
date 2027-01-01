---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b2ffb3d020e27ad62b15ac75fe7daa7589436d95b409701670b9ea78fbb50bd
title: Add the Sample OmniScript to the Assessment Record Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_add_the_sample_onboarding_omniscript_to_the_assessment_record_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_add_the_sample_onboarding_omniscript_to_the_assessment_record_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dca371cc8da41ce2855599bfcbc4e2a475d7889f78ff06a18807c02517e33090
description: Add the sample FSC_Onboarding OmniScript to the Assessment record page layout, so that your users can launch the OmniScript from the Assessment record page. The sample OmniScript provides your users a guided experience through the onboarding process.
products:
  - Financial Services
release: "264"
---
# Add the Sample OmniScript to the Assessment Record Page Layout

Add the sample FSC\_Onboarding OmniScript to the Assessment record page layout, so that your users can launch the OmniScript from the Assessment record page. The sample OmniScript provides your users a guided experience through the onboarding process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d244060e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d244060e66 ">To add an OmniScript to a record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d244060e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Go to Setup and then under OmniStudio Settings turn off Managed Package Runtime.
- If the sample FSC\_Onboarding OmniScript is deactivated, activate the OmniScript. See [Activate and Deploy OmniScripts](https://help.salesforce.com/s/articleView?id=xcloud.os_activate_and_deploy_omniscripts_19760.htm&type=5&language=en_US).

From the Lightning App Builder, add the standard OmniScript component to a Lightning record page. You can add multiple OmniScript components to a record page.

1. On an Assessment record page, from the Setup menu, click **Edit Page.**
2. From the Tabs component properties, click **Add Tab**.
3. Customize a tab by clicking it in the properties pane.
    
    You can select a different standard label, or click **Custom** and enter a tab name. For example, Assessments.
4. To add an OmniScript component to a tab, go to the canvas, select the tab, and then drag the OmniScript component from the Standard section to the space directly below the tab.
    
    When you add the OmniScript component, the first active OmniScript is added to the page. The component shows up on the canvas as a placeholder, and the Type and Subtype fields are filled from the first active OmniScript.
5. For Type. select **FSC**.
6. For SubType, select **Onboarding**.
7. If you added more than one OmniScript component to the tab, to modify the component's visibility by adding filters, set **Component Visibility**.
    
    For example, if you created multiple assessments for multiple products, you can add an OmniScript component for each assessment and make them visible on the Assessments tab based on the Assessment Type field value. When you define one or more filters and set the filter logic for a component, the component is hidden until the filter logic criteria are met. For more information on how to map an Application Form to an Assessment Type, see [Set Up Decision Matrices to Map an Application Form to an Assessment Type](https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_decision_matrices_to_map_an_application_form_to_an_assessment_type.htm&release=264.0.0&type=5 "Set up a Decision matrix and then build an expression set to automate the process of mapping an Application Form to an Assessment Type based on the Application Form Product selected by the applicant.").
8. Save your changes.