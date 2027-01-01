---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08ee00cb0dc20ad91aa1e45ad8a50b1dbf8698e8a0d29f21ef6c1b81bb69e907
title: Configure the Clinical Service Request Page for Referral Coordinators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_clinical_service_request_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_clinical_service_request_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57d973429708a656a78a2794b65b87de6d4c1f65288efcbf86f9cfd926e837d5
description: Schedule appointments, complete assessments, add care plans, enroll patients in care programs, and launch actions directly on a clinical service request.
products:
  - Health
release: "264"
---
# Configure the Clinical Service Request Page for Referral Coordinators

Schedule appointments, complete assessments, add care plans, enroll patients in care programs, and launch actions directly on a clinical service request.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71775e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71775e66 ">To use Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71775e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

1. In Lightning App Builder, add and customize the clinical service request record page's tabs and components. You can also open a clinical service request record and click Edit Page in the Setup menu.
    
    For example, add a custom tab named Appointments and then drag the Healthcare Appointment Scheduler component onto the tab. Similarly, add a custom tab named Assessments for the Assessment component.
    
    The clinical service request page supports these components.
    
     
    | Component | What It’s For |
    | --- | --- |
    | Action Launcher | Launch actions selected in an Action Launcher deployment that includes the Clinical Service Request object. Add the Action Launcher component directly to the page rather than to a tab on the page. |
    | Assessment | Complete assessments, for example, intake and eligibility assessments |
    | Healthcare Appointment Scheduler | Schedule appointments |
    | IndustriesHCCarePlanManager Flexcard | View and add care plans |
    
    For details about configuring each component or enabling the feature settings, see the related feature documentation.
2. Save and activate the record page.
3. In Object Manager, add relevant related lists to the clinical service request page layout.
    
    If a related list is not available, you may still need to enable the feature in your org.
    
     
    | Related List | What It’s For |
    | --- | --- |
    | Assessments | View assessments |
    | Care Plan Details | View and add care plans |
    | Care Program Enrollees | View and enroll in care programs |
    | Service Appointments | Schedule appointments |

#### See Also

- [Add the Intelligent Appointment Management Component to Record Pages](https://help.salesforce.com/s/articleView?id=ind.hc_iam_configure_intelligent_appointment_management_component.htm&release=264.0.0&type=5 "Give schedulers the ability to schedule appointments from accounts, clinical service requests, or tasks. Select the features and fields to include in the appointment console.")
- [Add the Assessment Component to Record and App Home Pages](https://help.salesforce.com/s/articleView?id=ind.add_assessment_component_to_patient_page.htm&release=264.0.0&type=5 "To give care coordinators like intake and behavioral health specialists quick access to assessments, add the Assessment component to pages. Record pages show assessments related to a particular patient, and app home pages show assessments for all of a user’s assigned patients.")
- [Add the Care Plan Interface to Record Pages](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_add_flexcard.htm&release=264.0.0&type=5 "To give your users quick access to care plans, add the IndustriesHCCarePlanManager Omnistudio Flexcard to the person account, case, or clinical service request record pages. Flexcards display contextual information in an at-a-glance format and provide access to relevant tasks for the displayed data.")
- [_Salesforce Help_: Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5&language=en_US)
- [_Salesforce Help_: Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US)
- [_Salesforce Help_: Add the Action Launcher Component to a Page](https://help.salesforce.com/s/articleView?id=ind.add_the_action_launcher_component_to_a_page.htm&type=5&language=en_US)