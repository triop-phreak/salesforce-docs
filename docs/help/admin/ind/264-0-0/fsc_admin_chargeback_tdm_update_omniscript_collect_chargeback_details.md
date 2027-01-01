---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 227ba590b87bcd8195a0078def9b34a79e18507d8ac69d3d672b99c8b3c10fba
title: Update Omniscript to Collect Chargeback Details for Mastercard Transaction Disputes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_chargeback_tdm_update_omniscript_collect_chargeback_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_update_omniscript_collect_chargeback_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94644c089051d459d4536b21e5ba3ca6be93a4b5e5aad279c97449f24031b4ce
description: Give your dispute case owners a guided process to review the details of a Mastercard disputed transaction and decide whether to proceed with a chargeback. Update the Omniscript and use it in the Stage Management Plan for initiating a chargeback.
products:
  - Financial Services
release: "264"
---
# Update Omniscript to Collect Chargeback Details for Mastercard Transaction Disputes

Give your dispute case owners a guided process to review the details of a Mastercard disputed transaction and decide whether to proceed with a chargeback. Update the Omniscript and use it in the Stage Management Plan for initiating a chargeback.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d130087e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130087e69 ">To configure an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130087e69 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p>Financial Services Cloud Standard</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130087e69 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130087e69 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Enable the Omnistudio Metadata setting. See [Enable Omnistudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&type=5&language=en_US).
    - Disable the Omnistudio Managed Package Runtime setting. See [Disable Managed Package Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&type=5&language=en_US).
    - Deploy the Discovery Framework Sample Template for Transaction Dispute Management. See [Add Assessment Questions in the Dispute Intake Omniscript](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_transaction_dispute_questions.htm&type=5&language=en_US) and follow the instructions for deploying the template.

1. From the App Launcher, find and select **OmniStudio.**
2. In the Omnistudio app, from the navigation bar, select **OmniScripts.**
3. In the OmniScripts list view, find and select **FSCTransactionDisputeManagement/CaptureInfoToCreateDisputeItmChgbk.**
4. Open version 1 of the Omniscript.
5. Create a clone of the Omniscript.
6. In the cloned version, locate the Provide Additional Details step.
7. In the Omniscript's Build panel, expand the OmniScripts section.
8. Drag the FSC/TransactionDisputeManagementAssessmentQuestionnaire Omniscript to the canvas above the Provide Additional Details step.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important Make sure that version 2 of the FSC/TransactionDisputeManagementAssessmentQuestionnaire Omniscript is active.
9. Remove the Provide Additional Details step from the Omniscript.
10. Select the TransactionDisputeManagementAssessmentQuestionnaire step.
11. In the Omniscript’s Properties panel, expand the Conditional View section.
12. Select **Show Element if True** as the condition type.
13. In the View Condition box, select **Show Element if True**.
14. Select **All Conditions Are Met**.
15. Enter ChangeReasonCode as the field, select **Equal To** as the operator, and enter Yes as the value.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If the reason code or reason subcode was updated during chargeback creation, then when you set this condition, it shows an assessment questionnaire to dispute case owners.
16. Save your changes.
17. To test the Omniscript behavior, preview your Omniscript.
18. Activate the Omniscript.