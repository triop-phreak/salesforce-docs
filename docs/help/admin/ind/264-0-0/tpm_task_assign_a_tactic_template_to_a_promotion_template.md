---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe6fd398118e2218604ebf1d3ed4daf5de658be9e361b21786ce317dbd6e34fb
title: Assign a Tactic Template to a Promotion Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_assign_a_tactic_template_to_a_promotion_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_assign_a_tactic_template_to_a_promotion_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2694f258358305b599ba17491fc9532ca9079df0596d24e8ef6cfead712ebe36
description: The Tactic Templates related list shows the list of tactic templates that are assigned to a promotion template. To create tactics while creating promotions using the promotion template, you can use only the tactic templates that are assigned to a promotion template.
products:
  - Consumer Goods
release: "264"
---
# Assign a Tactic Template to a Promotion Template

The Tactic Templates related list shows the list of tactic templates that are assigned to a promotion template. To create tactics while creating promotions using the promotion template, you can use only the tactic templates that are assigned to a promotion template.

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

1. From the App Launcher, find and select **Promotion Templates**.
2. From the Promotion Templates page, select the promotion template to which you want to add a tactic template.
3. Click **Related**.
4. Go to **Tactic Templates** | **New**.
5. On New Promotion Template Tactic Template page, select a tactic template.
6. To define the order that the tactic template appears when users add a tactic to a promotion, enter a number in the **Sort** field.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_warning.png)
    
    Warning To avoid errors, make sure that no two tactic templates share the same Sort value for a given Promotion Template.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note If you don’t find the Sort field, go to the Promotion Template Tactic Template layout in the object management settings and add the Sort field.
    
    This helps users quickly select the most relevant tactics for their business.
7. Save your changes.