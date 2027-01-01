---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b36fb4969cd70a855f8452d932f3db938bda1b48a1e55d84fd6d1b50872617f
title: Product Attributes for Retail Deposit Account Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_deposit_account_product_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_product_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 863fb50ef0bddc287afcacd56c7dddfe1be08aaad0518efb9bf06df0c0b37a96
description: Product attributes control how the Deposit Account Origination intake Omniscript behaves for each product. They determine the available funding methods, validate initial deposit requirements, and store proposal details. Configure these attributes in the Product Catalog to ensure the Omniscript launches, validates inputs, and generates offers correctly.
products:
  - Financial Services
release: "264"
---
# Product Attributes for Retail Deposit Account Origination

Product attributes control how the Deposit Account Origination intake Omniscript behaves for each product. They determine the available funding methods, validate initial deposit requirements, and store proposal details. Configure these attributes in the Product Catalog to ensure the Omniscript launches, validates inputs, and generates offers correctly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

The Deposit Account Origination intake flow requires these product attributes. Add these attributes to your deposit account product in the Product Catalog before deploying the Omniscript.

  
| API Name | Description | Used For |
| --- | --- | --- |
| InitialFundingMethod | Specifies the method by which the customer funds the deposit account at opening. | Displays available funding method options in the Initial Funding Details step. Supported values: ACH, Debit Card, Cash Deposit, Wire Transfer. |
| MinimumBalanceAmount | The minimum balance required to maintain the deposit account as per product terms. | Validates the applicant's initial deposit amount against the product minimum. Set a numeric default value, for example, 130000. |
| InitialDepositAmount | The amount the customer initially deposits when opening the account. | Stored as an Application Form Product Proposal attribute against the selected proposal. |
| OmniscriptName | The name of the Deposit Account Omniscript to launch for the intake flow. | Used to navigate to the Deposit Account intake Omniscript. Set the value to DepositAcct\_ApplicantIntake\_MultiLanguage. |
| InitialDepositDate | The date on which the customer makes the initial deposit into the account. | Stored as an Application Form Product Proposal attribute against the selected proposal. |