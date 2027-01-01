---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bfd0e54dc69dd316c85ff562138d323b02acf5d92e34edfc4b3560787ca1473
title: Configure Pre-Arbitration Rules for Mastercard Transaction Disputes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_chargeback_tdm_set_up_a_decision_matrix_to_identify_reason_codes_for_pre_arbitration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_set_up_a_decision_matrix_to_identify_reason_codes_for_pre_arbitration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0a45ed2db4f35c48a1e1fe2fcb5b35f22dad782d96216e7f19d1e0f4bac54de
description: When a disputed Mastercard transaction isn’t resolved during the second presentment, you can initiate pre-arbitration or arbitration based on the reason code that’s associated with the transaction. Mastercom mandates that disputed transactions with specific reason codes must undergo pre-arbitration before they can proceed to arbitration. For example, pre-arbitration is required where the dispute is associated with reason codes, such as 4808, 4837, and 4853.
products:
  - Financial Services
release: "264"
---
# Configure Pre-Arbitration Rules for Mastercard Transaction Disputes

When a disputed Mastercard transaction isn’t resolved during the second presentment, you can initiate pre-arbitration or arbitration based on the reason code that’s associated with the transaction. Mastercom mandates that disputed transactions with specific reason codes must undergo pre-arbitration before they can proceed to arbitration. For example, pre-arbitration is required where the dispute is associated with reason codes, such as 4808, 4837, and 4853.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d239235e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239235e69 ">To create, update, and delete decision matrices and matrix versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239235e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239235e69 ">To use decision matrices in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239235e69 ">Rule Engine Designer</td>

          </tr>
        </tbody>
      </table>

1. Create a standard decision matrix named Is Pre-Arbitration Required For Reason Code. See [Create a Standard Decision Matrix Manually](https://help.salesforce.com/s/articleView?id=ind.create_a_standard_decision_matrix_manually.htm&type=5&language=en_US).
    
    This matrix determines if disputed transactions must undergo pre-arbitration based on a combination of their reason code and reason code description.
2. Create three columns with these settings.
    
      
    | Column Header | Header Type | Data Type |
    | --- | --- | --- |
    | ReasonCode | Input | Text |
    | ReasonCodeDescription | Input | Text |
    | IsPreArbRequired | Output | Boolean |
3. Add these sample rows and values.
    
      
    | ReasonCode | ReasonCodeDescription | IsPreArbRequired |
    | --- | --- | --- |
    | 4808 | Authorization-Related Chargebacks | Not checked |
    | 4834 | ATM Disputes | Not checked |
    | 4837 | No Cardholder Authorization | Checked |
    | 4853 | Cardholder Disputes | Checked |
    | 4870 | Chip Liability Shift | Not checked |
4. Save your changes.
5. Activate the decision matrix version.
    
    After creating the decision matrix, reference it from the FSCTransactionDisputeManagementomniscriptCaptureInfoToCreateDisputeItmArbtCase Omniscript that’s used to collect the details required for initiating pre-arbitration. See [Update Omniscript to Collect Pre-Arbitration and Arbitration Details](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_collect_pre_arbitration_and_arbitration_details.htm&release=264.0.0&type=5 "Give your dispute case owners a guided process to collect the details required for initiating pre-arbitration or arbitration for a disputed Mastercard transaction that wasn’t resolved during the second presentment. With the guided process, dispute case owners can update the reason code and reason subcode if the ones assigned during the chargeback are no longer appropriate.").