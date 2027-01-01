---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57007eb8011106bd331ee725e32e1ede0f9a23c071e67e7b8a21187c4ab2e8b9
title: Configure Dispute Reason Codes and Reason Subcodes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_chargeback_tdm_configure_dispute_reason_codes_and_reason_subcodes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_configure_dispute_reason_codes_and_reason_subcodes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cbda3b52ab7b218910dccef96f40222e58a6172587268f561f713ec09808e5b
description: When a service representative captures a transaction dispute request, they select a reason code and a reason subcode that describe the issue in the transaction. To make sure that these codes are available during the dispute intake process, add them as picklist values, and create dispute reason records.
products:
  - Financial Services
release: "264"
---
# Configure Dispute Reason Codes and Reason Subcodes

When a service representative captures a transaction dispute request, they select a reason code and a reason subcode that describe the issue in the transaction. To make sure that these codes are available during the dispute intake process, add them as picklist values, and create dispute reason records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d290387e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d290387e69 ">To add picklist values in Status Field in Dispute Item Object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d290387e69 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Financial Services Cloud Standard</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d290387e69 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d290387e69 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Standardize the dispute resolution process across different payment networks by configuring the dispute reason codes and subcodes. While your service representatives select the codes during dispute intake, these codes also determine the appropriate resolution path so that every dispute follows the specific resolution rules mandated by payment networks.

1. Add picklist values.
    1. From the object management settings for Dispute Reason, go to Fields & Relationships.
    2. For the Reason Code field, add the Mastercom-regulated reason codes as picklist values.
        
        For a sample list of reason codes, see [Sample Dispute Reason Codes and Subcodes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_sample_dispute_reason_codes_and_subcodes.htm&release=264.0.0&type=5 "Reason codes and subcodes are essential for managing transaction disputes effectively throughout the various phases of a dispute lifecycle. Use these codes to categorize disputes, streamline the initial capture process, guide the dispute process, and ensure consistency and clarity for all stakeholders involved in dispute resolution.").
    3. For the Reason Subcode field, add the subcodes mapped to a reason code.
        
        For a sample list of reason subcodes, see [Sample Dispute Reason Codes and Subcodes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_sample_dispute_reason_codes_and_subcodes.htm&release=264.0.0&type=5 "Reason codes and subcodes are essential for managing transaction disputes effectively throughout the various phases of a dispute lifecycle. Use these codes to categorize disputes, streamline the initial capture process, guide the dispute process, and ensure consistency and clarity for all stakeholders involved in dispute resolution.").
    4. Save your changes.
2. Create dispute reason records with reason codes and reason subcodes.
    1. From the App Launcher, find and select **Dispute Reasons.**
    2. Click **New**.
    3. On the New Dispute Reason page, create a record by filling in details for every reason code and subcode combination. Enter the reason code name, reason subcode name, payment network, reason code, reason subcode, reason code valid from date, reason code valid to date, and card type.
        
        Card disputes require the Card Type and Reason Subcode Name, while ACH disputes require the Reason Subcode Type. Select the **Is Active** checkbox for the dispute reason record.
        
        The Card Type field includes pre-populated picklist values. This field specifies the type of card used in the disputed transaction, for example, a credit card.
        
        The Payment Network field includes pre-populated picklist values. This field specifies the payment network that facilitates the exchange of funds between the involved parties, for example, Mastercard.
    4. To save your current record and immediately create another record, Click **Save & New**.
    5. Repeat this process for all reason code and reason subcode combinations that you require. For a sample list of reason code and subcode combinations, see [Sample Dispute Reason Codes and Subcodes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_sample_dispute_reason_codes_and_subcodes.htm&release=264.0.0&type=5 "Reason codes and subcodes are essential for managing transaction disputes effectively throughout the various phases of a dispute lifecycle. Use these codes to categorize disputes, streamline the initial capture process, guide the dispute process, and ensure consistency and clarity for all stakeholders involved in dispute resolution.").
    6. Save your changes.