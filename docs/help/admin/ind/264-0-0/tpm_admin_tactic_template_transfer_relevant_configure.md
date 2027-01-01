---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d91b591ea0dc6cf50e3f5c9d26dfc2200f93c5eceb9ff829b6c92a0d8cc78788
title: Configurations for Multiple Tactic Templates as Transfer-Relevant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_tactic_template_transfer_relevant_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_tactic_template_transfer_relevant_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a88546de164f6ff5fd5a5596a475426375d994013c964de9e8097c660eeb2b3
description: Marking multiple tactic templates as transfer-relevant controls which template's tactics transfer to Retail Execution, unless you enable Allow_Multi_Template_Transfer to transfer from more than one.
products:
  - Consumer Goods
release: "264"
---
# Configurations for Multiple Tactic Templates as Transfer-Relevant

Marking multiple tactic templates as transfer-relevant controls which template's tactics transfer to Retail Execution, unless you enable Allow\_Multi\_Template\_Transfer to transfer from more than one.

### Required Editions

In Trade Promotion Management (TPM), use the same promotion template across promotions. If multiple tactic templates relate to promotions, mark them as transfer-relevant in a Promotion Template Tactic Template record.

The Key Account Manager (KAM) sets up a promotion based on a specific promotion template and decides which tactic to apply during promotion setup. You also control whether promotions with tactics from more than one of those templates transfer to Retail Execution.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122508e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122508e69 ">To create a custom setting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122508e69 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

You can configure multiple tactic templates as transfer-relevant. However, tactics from only one of the marked templates can be transferred from a TPM promotion. This behavior is enforced by standard validation. To change this behavior, create the `Allow_Multi_Template_Transfer` system setting with a value of true, as described below.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important Create the Allow\_Multi\_Template\_Transfer setting only if you replace the standard Promotion Transfer process with your own logic to consolidate TPM promotions and tactics into Retail Execution. Without your own consolidation logic, the Retail Execution promotion contains only the selected tactic's data. If you also create the Skip\_Transfer\_Prodt\_Resol\_<salesOrg> setting, the promotion contains no products, and the transfer is incomplete. You take responsibility for the transfer output and for staying within these platform limits: 1,000 products per promotion and 10,000 Data Manipulation Language (DML) operations per transaction. Salesforce doesn't support custom extensions built on this approach.

## Mark Multiple Tactic Templates as Transfer-Relevant

By default, Trade Promotion Management (TPM) lets you mark only one tactic template as transfer-relevant per promotion template. To mark more than one, create the Mult\_Tactic\_Templates\_Tfr\_Relevant system setting.

1. From Setup, in the Quick Find box, enter Custom Settings and then select **Custom Settings**.
2. Find System Setting and click **Manage** for the setting.
3. Click **New** and provide Mult\_Tactic\_Templates\_Tfr\_Relevant as the name.
4. Save your changes.

#### See Also

- [UI Customization](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/tpm_ui_customization.htm)

## Transfer Promotions from Multiple Tactic Templates

By default, Trade Promotion Management (TPM) rejects the transfer of a promotion when its tactics come from more than one transfer-relevant Tactic Template. To let those promotions transfer, create the Allow\_Multi\_Template\_Transfer system setting with a value of true.

1. From Setup, in the Quick Find box, enter Custom Settings and then select **Custom Settings**.
2. Find System Setting and click **Manage** for the setting.
3. Click **New** and provide Allow\_Multi\_Template\_Transfer as the name.
4. In the Value field, enter true.
5. Save your changes.