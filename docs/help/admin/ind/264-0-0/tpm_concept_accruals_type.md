---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a238ed61c5e635af0ffc6643fdb3ba16e085f3d8aebb1c04de932cd241267038
title: Rule Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_accruals_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_accruals_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d000dd5a650786fd99aafaf70e4c965351b79b536ca4309ef882eeb9c121819f
description: You can calculate accruals using rules that you configure. The method you choose depends on your business scenario.
products:
  - Consumer Goods
release: "264"
---
# Rule Types

You can calculate accruals using rules that you configure. The method you choose depends on your business scenario.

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

- **[Dynamic Accrual Calculation](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_dynamic_accruals.htm&release=264.0.0&type=5)**  
    The dynamic or rate per unit method is ideal for promotions with variable costs, like per-case rebates or percentage-based discounts. It calculates the accrual by multiplying a rate that you define by an actual value, such as sales volume.
- **[Lump Sum Effective Date Accrual Calculation](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_lumpsum_effective_date_accruals.htm&release=264.0.0&type=5)**  
    The Lump Sum Effective Date method is perfect for fixed, one-time costs, such as slotting fees or display setup charges. It applies the entire fixed amount as a single accrual on a specific date you choose.
- **[Lump Sum Equal Split Accrual Calculation](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_lumpsum_equal_split_accruals.htm&release=264.0.0&type=5)**  
    The Lump Sum Equal Split method evenly distributes a total fixed amount over a defined period. This is useful for costs that are incurred over the entire duration of a tactic, such as weekly advertising space.