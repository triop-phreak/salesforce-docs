---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab65910eeb90ee31cf50e7e350058f55482eedf09fa820feca6d14d207c6871b
title: Add the Assessment Component to Record and App Home Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/add_assessment_component_to_patient_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.add_assessment_component_to_patient_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b1feae35423485d03c02494964508139a49772cb4efc818b0a096fdb6f19a50
description: To give care coordinators like intake and behavioral health specialists quick access to assessments, add the Assessment component to pages. Record pages show assessments related to a particular patient, and app home pages show assessments for all of a user’s assigned patients.
products:
  - Health
release: "264"
---
# Add the Assessment Component to Record and App Home Pages

To give care coordinators like intake and behavioral health specialists quick access to assessments, add the Assessment component to pages. Record pages show assessments related to a particular patient, and app home pages show assessments for all of a user’s assigned patients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d137316e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137316e66 ">To add a component in App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137316e66 ">Edit access for the page layout of the object where you’re adding the
              component</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter App Builder in the Quick Find box, and then select **Lightning App Builder**.
2. Next to a page, select **Edit**.
    
    You can add the Assessment component to a patient record page, case, clinical service request, or app home page.
3. For the Assessment component add a custom tab labeled Assessments.
4. Drag the **Assessment** component to the new Assessments tab.
    
    The Assessment component has three tabs: Assessments, To-Do Assessments, and Assessment Finder.
5. (Optional) Customize the tab.
    1. In the Assessment component's properties panel, click **Add Tab**.
    2. Drag the tabs to change the display order.
    3. Delete tabs that aren't required, but make sure at least one tab is always visible.
    4. Rename the tabs across for a supported record page (account, case, contact, and clinical service request).
6. Select the Assessment and Assessment Envelope fields to appear on the Assessment component.
    
    The Assessment component supports standard fields only.
    
    ![List of fields in the Assessment component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_admin_assessment_setup_fields.png)
7. Select the OmniProcess fields to appear on the Assessment card.
    
    ![List of OmniProcess fields in the Assessment component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_admin_assessment_setup_omni_fields.png)
    
    To filter sample assessments by type or subtype in the Assessment component, go to the OmniProcess object in Object Manager, and then add the sample picklist values for the Type and Sub Type fields.
8. Save your changes and then activate the page.

#### See Also

- [_Salesforce Help_: Customize the Health Cloud Console](https://help.salesforce.com/s/articleView?id=ind.landing_console.htm&release=264.0.0&type=5 "We’ve built the Health Cloud console to be a powerful tool that you can tailor to fit how your organization manages people and the activities related to their care. From translating labels, using your own timeline icons, or changing fields in the patient card, you have the flexibility to make the console work the way your users work. Although not every component of a managed package is customizable, you can edit the key components to make your instance of Health Cloud fit your users' needs.")