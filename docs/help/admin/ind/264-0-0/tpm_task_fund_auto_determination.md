---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb1de59bac7729e7d08c0c7f13f099a5896e1cdd6595e906ba03ca417444412b
title: Fund Auto-Determination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_fund_auto_determination.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_fund_auto_determination.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d96967ebf9e2f6cf68e48c329aef73a8071275246190288ab5228b16826547c7
description: You can automate the process of assigning funds to tactics via fund auto-determination. Fund auto-determination provides more accurate results, reduces the human effort and time involved, improves the user experience, and makes the process less error-prone.
products:
  - Consumer Goods
release: "264"
---
# Fund Auto-Determination

You can automate the process of assigning funds to tactics via fund auto-determination. Fund auto-determination provides more accurate results, reduces the human effort and time involved, improves the user experience, and makes the process less error-prone.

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

**Prerequisites**

Before you run fund auto-determination, ensure that you:

- Select the Enable Tactic Auto Fund Assignment option for the corresponding sales org.
- Define the default fund template for the corresponding sales org.
- Select the SObject Type of the KPI map as Tactic\_Fund\_\_c.
- Enable writeback for the corresponding KPI definition and selected the storage levels of the writeback KPI as either Tactic, Category, or Brand.

1. On the Promotion Detail page, click **Edit**.
2. Select a tactic to which to want to add a fund.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note When you enable fund auto-determination, the system hides the Manage Funds button from the Tactic Funds card.
    
    The system shows the Fund Template field in the main information section that includes all the fund templates (that is, fund types) related to the selected tactic template.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note
    
    The system shows fund templates in the dropdown list based on the Sort field of the fund template (ascending).
    
    The system also determines the availability of the brand development and category development fund templates in the fund template field based on the Available Product Levels of the promotion template:
    
    - If the Available Product Levels doesn’t contain Brand, brand development fund (BDF) isn’t available for selection even if BDF fund template is assigned to the tactic template and sales org.
    - If the Available Product Levels doesn’t contain Category, category development fund CDF isn’t available for selection even if CDF fund template is assigned to the tactic template and sales org.
    
    - If you define the default fund template for the tactic template, it’s the preselected value in the dropdown list. All fund templates that are assigned to the tactic template are also available.
    - If you assign at least one fund template to the tactic template, the first template in the sorted list is the preselected value in the dropdown list. All fund templates that are assigned to the tactic template are also available.
    - If none of these conditions are met, the default fund template of the sales org is the preselected value in the dropdown list. Only this template is available.
3. If you want to change the preselected fund template, from the dropdown list, select a fund template.
    
    - If you select the fund template from the dropdown list, it’s the relevant fund template.
    - If the default fund template is defined for the tactic template, it’s the relevant fund template.
    - If no fund template is defined, the default fund template of the sales org is the relevant fund template.
    
    After the fund template is determined, the system determines the relevant active funds based on these criteria:
    
    - The fund template of the corresponding fund is the same as that of the relevant fund template of the promotion tactic.
    - The anchor customer of the fund and the anchor customer of the promotion are the same.
    - If the anchor type of the fund template is Customer Product, at least one tactic product must belong to the anchor product of the fund.
    - The start date of the tactic must fall within the date range for which the fund is valid.
    
    The valid funds are shown on the Tactic Funds card.