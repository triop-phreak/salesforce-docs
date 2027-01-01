---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62a0a42ca40e02630ed37d5519d77223c61165d097cd40b2c23be37be354d0cb
title: Locate Default Context Definition for Work Order Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_woe_locate_default_content_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_locate_default_content_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5d491e093d7b0a6f489a60bdc55df6632820b8ccc321d00112c096163f587f7
description: Identify the context definition associated with the Industry Field Service Asset Service Lifecycle Management license.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Locate Default Context Definition for Work Order Estimation

Identify the context definition associated with the Industry Field Service Asset Service Lifecycle Management license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23448e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23448e70 ">To set up Salesforce Pricing</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23448e70 ">Salesforce Pricing admin AND Salesforce Pricing Manager AND Salesforce Pricing Design
              Time User</td>

          </tr>
        </tbody>
      </table>

Follow these steps to identify the context definition:

1. From Setup, in the Quick Find box, enter Context Definitions, and then select **Context Definitions**.
2. In the Standard Definitions tab, find the file-based context definition named WorkEstimationCoveragesContext.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note

The default Context Definition includes the out of the box (OOTB) IFSQuoteLineItemEntityMapping Context Mapping. This mapping provides a foundation to map Context attributes with the corresponding fields in the QuoteLineItem entity.

The values for AssetWarrantyId, WarrantyId, ServiceContractId, and EntitlementId that are applied are part of the Context Definition under the WorkOrderEstimationTransactionItem level. These values are populated through the Work Order Estimation Connect API when you select coverages in the Work Order Estimation UI.

You can use the default Context Definition to set up a new Pricing Procedure by using the default mapping. Use this option if you don’t need additional attributes or mappings.