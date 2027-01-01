---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6e58aaaf25f64da33e40e3e0e4b558ae42f3f88bec6f2b8493408f3ce1f362b
title: TPM Accrual Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_accrual_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 776691cdcfd817d290239b951c99bdd2e6b293338caa8e770ff26adf455889cb
description: This data kit integrates the generic accrual engine with TPM data.
products:
  - Consumer Goods
release: "264"
---
# TPM Accrual Data Kit

This data kit integrates the generic accrual engine with TPM data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade Promotion
              Management, Data Cloud, and CRM Analytics are enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Three data transforms are part of this data kit.

 
| Transform | Function |
| --- | --- |
| TPM\_DATA\_TO\_ACCRUAL\_INPUT | Fills the input data lake objects (DLOs) with CRM data and the data fetched from Consumer Goods Processing Services. |
| TPM\_ACCRUAL\_CONFIGURATION\_GENERATION | Generates the accrual configuration from the given TPM configuration and fills the configuration DLOs. |
| TPM\_ACCRUAL\_OUTPUT\_DECORATION | Enriches the generic accrual output records with TPM data. Data from the output DLO Accrual Output Decorated can then be used in reports and in promotion P&Ls through Data Cloud Read KPIs. |
| TPM\_CALCULATE\_TACTIC\_FUND\_LIABILITY\_USING\_ACCURALS | Calculates a fund's liability. |

For TPM Accrual data kit, data is fetched from these tables:

- promotionmeasures
- dailymeasurereal
- paymenttacticmeasures

Here are a few examples of measure codes for data input to the TPM Accrual data kit.

- SHIP: For daily measure real inputs to be considered for accruals.
- BPTS, PPTS: For planned spend.
- PAMC: For closed payments to calculate the paid amount. If you turn on claim adjustments in accruals, an adjusted claim also provides its original paid amount and a correction entry with the reversed amount.