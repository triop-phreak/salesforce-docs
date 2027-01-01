---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6f14d5e488ef765731f3c13c7c8380aa0a7ca28995e0f1a0dae548c2f338f71
title: View Tactic Product Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_view_tactic_product_conditions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_view_tactic_product_conditions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2cd7553204c791f3f1a247d394943647c6ef79517e7324653a964e97825f3ac
description: View the tactic product conditions that the system generates for a tactic's configured products, including any time constraints applied during calculation.
products:
  - Consumer Goods
release: "264"
---
# View Tactic Product Conditions

View the tactic product conditions that the system generates for a tactic's configured products, including any time constraints applied during calculation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

A tactic product condition is generated out of a specific tactic on the configured product level. Tactic product conditions contain relevant details about the corresponding tactic and product.

Depending on the settings, the system automatically creates tactic product conditions with or without time constraints in the database only if the required criteria are met in live and batch calculations.

When you run a nightly batch, the tactic product conditions that are saved on the database are synchronized with your org.

1. From the App Launcher, find and select **Tactic Product Conditions**.
2. On the Tactic Product Conditions page, from the List View menu, select a view.
3. From the list of records, click a record link.
    
    The corresponding Tactic Product Conditions Detail page appears.