---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9608234c6131d6ca3e52440caf8c451ac06d2b95d4383121f478b2fe85fd833
title: Collect Pre-Arbitration and Arbitration Details for Mastercard Transaction Disputes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_chargeback_tdm_collect_pre_arbitration_and_arbitration_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_collect_pre_arbitration_and_arbitration_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f199acf35ea60a8599e6b9afe2615d6b49248340a846ba8e40f6358517b8c57
description: Give your dispute case owners a guided process to collect the details required for initiating pre-arbitration or arbitration for a disputed Mastercard transaction that wasn’t resolved during the second presentment. With the guided process, dispute case owners can update the reason code and reason subcode if the ones assigned during the chargeback are no longer appropriate.
products:
  - Financial Services
release: "264"
---
# Collect Pre-Arbitration and Arbitration Details for Mastercard Transaction Disputes

Give your dispute case owners a guided process to collect the details required for initiating pre-arbitration or arbitration for a disputed Mastercard transaction that wasn’t resolved during the second presentment. With the guided process, dispute case owners can update the reason code and reason subcode if the ones assigned during the chargeback are no longer appropriate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d337069e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d337069e69 ">To configure Omniscripts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d337069e69 ">
              <p>Omnistudio admin</p>
              <p>AND</p>
              <p>Financial Services Cloud Standard</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Enable the Omnistudio Metadata setting. See [Enable OmniStudio Metadata API Support.](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&type=5&language=en_US)
- Disable the Omnistudio Managed Package Runtime setting. See [Disable Managed Package Runtime.](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&type=5&language=en_US)

1. From the App Launcher, find and select **Omnistudio**.
2. In the Omnistudio app, from the navigation bar, select **Omniscripts**.
3. In the Omniscripts list view, find and select **FSCTransactionDisputeManagement/CaptureInfoToCreateDisputeItmArbtCase**.
4. Open version 1 of the Omniscript.
5. To create a clone of the Omniscript, click **New Version**.
6. In the cloned version of the Omniscript, find and select the **IsPreArbMandatoryForReasonCode** decision matrix element.
7. In the Properties panel, expand **Remote Properties**, and select the name of the decision matrix that you created to identify the reason codes for which pre-arbitration is mandatory. See [Set Up a Decision Matrix to Identify Reason Codes for Pre-Arbitration.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_set_up_a_decision_matrix_to_identify_reason_codes_for_pre_arbitration.htm&release=264.0.0&type=5 "When a disputed Mastercard transaction isn’t resolved during the second presentment, you can initiate pre-arbitration or arbitration based on the reason code that’s associated with the transaction. Mastercom mandates that disputed transactions with specific reason codes must undergo pre-arbitration before they can proceed to arbitration. For example, pre-arbitration is required where the dispute is associated with reason codes, such as 4808, 4837, and 4853.")
8. Activate the Omniscript.