---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31a727f27b11f570000dbcf491d5badd5e7991d0cdbd128f70255616cabbbcb9
title: Set Up Controls Management for IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_setup_controls_mgmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_setup_controls_mgmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 042ca9b214832cc7035e5c8262b37cb0bf385761e94f6c64ba1cf0b87d65e9c9
description: Bring Controls Management online for your org. Turn on the feature in Salesforce Go, enable the control implementation methods that match how your compliance team works, assign permission sets, and install prebuilt controls so your admins can start authoring controls, building validation procedures, and running compliance tests.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up Controls Management for IT Compliance

Bring Controls Management online for your org. Turn on the feature in Salesforce Go, enable the control implementation methods that match how your compliance team works, assign permission sets, and install prebuilt controls so your admins can start authoring controls, building validation procedures, and running compliance tests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69801e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69801e74 ">To turn on Controls Management, enable implementation methods, assign permission
              sets, and install prebuilt controls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69801e74 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

Make sure your org has the IT Compliance Employee Add-on, Incident Management Add-on, Business Rules Engine (Runtime and Standard Add-ons), and Context-Based Platform Add-on licenses provisioned. Compliance Validation with AI also requires Einstein Generative AI.

Controls Management gives your compliance team one place to author the safeguards that enforce your regulations, policies, and risk mitigations. Compliance officers create and version compliance controls, group them into validation procedures, and pick the implementation method that best fits each control, including Business Rules Engine, Apex, LLM prompts, Action Plans, or Document Checklists.

To get started faster, you can install prebuilt IT compliance controls that enforce common IT service management checks on incidents and change requests.

## Turn On Compliance Controls

Turn on the Compliance Controls feature in Salesforce Go.

1. On the Salesforce Go page, click the **Features** tab, and then search for and select **Accelerate Trust with Unified Risk and Compliance**.
2. Next to **Compliance Controls**, click **Set Up**.
3. Turn on the **Compliance Controls** toggle.

## Turn On Control Implementation Methods

Turn on the implementation methods that match how your compliance team enforces controls, and then complete the configuration for each one.

1. Under **Complete the Required Steps**, next to **Implement Compliance Controls**, click **Go to Feature Page**.
2. On the **Implement Compliance Controls** page, turn on the implementation methods that match how your compliance team enforces controls.
    
     
    | Implementation method | When to turn it on |
    | --- | --- |
    | Control Implementation Using Apex | Implement complex validation control logic using Apex classes to ensure that any action taken within a workflow is compliant. |
    | Control Implementation Using BRE | Configure validation control logic using Business Rules Engine and expression sets to ensure any action taken within a workflow is compliant. |
    | Control Implementation Using Action Plans | Track non-validation compliance tasks using Action Plans and templates to ensure all required tasks are completed. |
    | Control Implementation Using Document Checklist | Track required documents using checklist items and approval workflows to ensure all compliance documents are collected. |
    | Control Implementation Using Compliant Data Sharing | Grant access to sensitive data using Compliant Data Sharing so that users or groups only see data based on contextual roles. |
    | Effectiveness Reports | Show the effectiveness of compliance controls, identify gaps, and monitor and report legal and regulatory compliance. |
    | Compliance Control Testing | Test controls at key stages to confirm they work as designed, mitigate risks, and meet compliance requirements. |
    | Compliance Validation with AI | Automate compliance control validation by using AI prompt templates to analyze unstructured content like emails and transcripts against your policies. |
3. For each implementation method you turned on, click **Keep Going** and complete the configuration steps for that method.

## Assign the Compliance Admin Permission Set

Give administrators and compliance users access to author controls and validation procedures.

1. Return to the **Compliance Controls** feature page, and click **Manage User Access**.
2. Assign the Compliance Admin permission set to the administrators who configure controls and to the compliance users who author controls and validation procedures.

## Install Out-of-the-Box IT Compliance Controls

Add prebuilt controls that enforce common IT service management checks on incidents and change requests. Each control installs with its Business Rules Engine expression set, validation procedure, and record-triggered flow, so you can use the control as is or extend it to match your own policies.

1. On the Salesforce Go page, click the **Features** tab, and then search for and select **Accelerate Trust with Unified Risk and Compliance**.
2. Next to **Compliance Controls**, click **Set Up**.
3. Under **Install Out-of-the-Box IT Compliance Controls**, next to **Install IT Compliance Controls**, click **Go to Installation Page**.
4. On the **IT Compliance Controls** page, choose an installation option, and then click **Start**.
    
    - **Standard Installation** installs the compliance foundation and all compliance controls. The compliance foundation is required for all IT compliance controls. It turns on Context Definitions and installs the extensions that the controls use to check incidents and change requests.
    - **Custom Installation** installs the compliance foundation and the compliance controls that you select.
5. If you chose Custom Installation, under **Optional Features**, click **Select** next to each control that you want to install, and then click **Next**.
    
    The **Compliance Foundation** is already selected because all IT compliance controls require it. You can choose from these controls.
    
    - **Require Resolution Summary to Close Incidents** blocks users from resolving or closing an incident until the Resolution Summary field is filled in, so that every closed incident has a documented resolution for audits.
    - **Require Complete Change Record for Production Approval** prevents users from approving a change request until it has a reviewer, final review notes, and a risk and impact analysis of at least 30 characters, so that every production change has documented review evidence.
    - **Require a Different Reviewer to Approve Changes** prevents users from approving a change request when the change owner is also the reviewer, so that the person who implements a change can't approve it.
    - **Block Standard Type on High-Risk Changes** prevents users from saving a high-risk change request with the Standard change type, so that high-risk changes go through change advisory board review as Normal or Emergency changes.
6. Review your selections, and finish the installation.
    
    The controls install in Draft status and don't enforce anything until you finish setting them up. For each installed control, activate the control version, map the business context on the validation procedure, and then submit and activate the validation procedure version. The next sections walk you through these steps.

## Activate a Control Version

Activate the control version so the control can take effect. The control's rule processor is already set to the installed expression set.

1. On the **IT Compliance Controls** page, under **Take the Next Steps**, find the control that you want to activate.
2. Next to **Activate the Control Version**, click **Learn How to Activate a Control Version**, and follow the steps to activate the control version.

## Map the Record to the Validation Procedure

Tell the validation procedure which record the control checks.

1. Under **Take the Next Steps**, click **Open Validation Procedures**.
2. Open the validation procedure for the control, and then click **Configure Procedure**.
3. For the control input variable, select the business context parameter that matches the record.
    
    Select the Incident business context parameter for incident controls and the Change Request parameter for change controls.
4. Review the summary, and then click **Submit**.

## Activate the Validation Procedure Version

Submit and activate the validation procedure version so the control starts enforcing your policy.

1. Under **Take the Next Steps**, next to **Submit and Activate the Validation Procedure Version**, click **Learn How to Activate a Validation Procedure**.
2. Submit the validation procedure version, and then activate it.
    
    After you activate the version, users who save a record that doesn't meet the control see a compliance check error and can't save until they fix the record. For example, a user who closes a major incident with a short resolution summary sees "Compliance Check Failed: Ensure no major incident is closed without a detailed summary (min. 30 chars) of the resolution and root cause."