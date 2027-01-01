---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfe2952f3115717cdd43015d70dc1d8b67b7446e6156308feb36be4d2ab67ba5
title: Skip Product Resolution for a Sales Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_product_resolution_sales_org_skip.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_product_resolution_sales_org_skip.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa96b3b6038d5579faced49d65d49b11876631e0f49701ea4d9ffea97479d6a8
description: If you don't need product resolution during transfer for a specific sales org, skip it by creating the Skip_Transfer_Prodt_Resol_<salesOrg> system setting for that org with a value of true. The system then transfers promotions from that sales org without any tactic products.
products:
  - Consumer Goods
release: "264"
---
# Skip Product Resolution for a Sales Org

If you don't need product resolution during transfer for a specific sales org, skip it by creating the Skip\_Transfer\_Prodt\_Resol\_<salesOrg> system setting for that org with a value of true. The system then transfers promotions from that sales org without any tactic products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d77072e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77072e68 ">To create a custom setting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77072e68 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Create the custom setting with your sales org identifier appended to the name. For example, for sales org `1010`, name the setting `Skip_Transfer_Prodt_Resol_1010`.

1. From Setup, in the Quick Find box, enter Custom Settings and then select **Custom Settings**.
2. Find System Setting and click **Manage** for the setting.
3. Click **New** and provide Skip\_Transfer\_Prodt\_Resol\_<salesOrg> as the name where `<salesOrg>` is your sales org identifier.
4. In the Value field, enter true.
5. Save your changes.