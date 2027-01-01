---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25adf126f9da0acf3c01e0e5344c70ecf0f181d8abafaa33d67e41aff19c52f7
title: Disable Opportunity Splits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/teamselling_opp_splits_disable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.teamselling_opp_splits_disable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b067f876ecf18b750760d6c4512702a3415d5783a6c48ec77750e3fb214e8b3
description: If you’re not using opportunity splits and you don’t want to retain the data, you can disable the feature.
products:
  - Sales Cloud
release: "264"
---
# Disable Opportunity Splits

If you’re not using opportunity splits and you don’t want to retain the data, you can disable the feature.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74635e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74635e75 ">To disable opportunity splits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74635e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_warning.png)

Warning Disabling opportunity splits is an irreversible process, resulting in the following changes.

- Opportunity splits and opportunity product splits on all opportunities are permanently deleted.
- Opportunity and product split reports are permanently deleted.
- Custom reports that were built using opportunity split and opportunity product split report templates still appear on the Reports tab, but you can’t access these reports.
- Opportunity split and opportunity product split forecast types and their related forecasting data is deleted.

1. From Setup, use the Quick Find box to find **Opportunity Splits Settings**.
2. Disable opportunity splits, confirming that you want to delete all splits data.

#### See Also

- [Deactivate or Delete Opportunity Split Types](https://help.salesforce.com/s/articleView?id=sales.teamselling_split_types_remove.htm&release=264.0.0&type=5 "Deactivating a split type removes it from the Salesforce interface while saving the underlying data, so that you can reactivate it later. You can have a maximum of eight active split types. If your users need another split type, you can deactivate a split type to reallocate one. Deleting a split type permanently removes all related data, reducing your storage needs.")