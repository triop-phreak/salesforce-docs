---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8e6baac722c098159b7b07fd7b9aab1a3f6ac9d4218edd3661bb5e2a902aad1
title: Deactivate or Delete Opportunity Split Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/teamselling_split_types_remove.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.teamselling_split_types_remove.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88cd78bfe11ba0bfe941bddfcc37071a10b31e0198a145a11764a22672a47521
description: Deactivating a split type removes it from the Salesforce interface while saving the underlying data, so that you can reactivate it later. You can have a maximum of eight active split types. If your users need another split type, you can deactivate a split type to reallocate one. Deleting a split type permanently removes all related data, reducing your storage needs.
products:
  - Sales Cloud
release: "264"
---
# Deactivate or Delete Opportunity Split Types

Deactivating a split type removes it from the Salesforce interface while saving the underlying data, so that you can reactivate it later. You can have a maximum of eight active split types. If your users need another split type, you can deactivate a split type to reallocate one. _Deleting_ a split type permanently removes all related data, reducing your storage needs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55819e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55819e78 ">To deactivate or delete a split type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55819e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, use the Quick Find box to find **Opportunity Splits Settings**. Click **Edit Split Types**.
2. To deactivate a split type, deselect the split type you want to deactivate and then save.
3. To delete a split type, click ![the Delete icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/salesteam/delete_60.png) and then save.
    
    You can’t delete the default split types.
    
    If your Salesforce org contains many opportunities, deleting a split type can take several hours.

#### See Also

- [Disable Opportunity Splits](https://help.salesforce.com/s/articleView?id=sales.teamselling_opp_splits_disable.htm&release=264.0.0&type=5 "If you’re not using opportunity splits and you don’t want to retain the data, you can disable the feature.")