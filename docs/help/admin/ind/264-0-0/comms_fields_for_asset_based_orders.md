---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f699d12b5e052c29c4c0a31e587d3e204fdf2bbc3c5c36e7409b9bf574457e90
title: Fields for Asset-Based Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_fields_for_asset_based_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_fields_for_asset_based_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a9013137e6d5b9f2f18989d7c2393e093a120fd0b182493c292e6a0d1c86c99
description: The following table lists the details required for asset-based orders. The fields listed below exist on the Asset sObject.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Fields for Asset-Based Orders

The following table lists the details required for asset-based orders. The fields listed below exist on the Asset sObject.

When changing an asset to a quote or order, the line item quantities are disabled. This is because it is not possible to change the line item quantities while converting an asset to a quote or an order.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215881e37">
              <p style="margin-bottom:0;">Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215881e43">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e37 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e43 ">
              <p style="margin-bottom:0;">The asset name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e37 ">
              <p style="margin-bottom:0;">AccountId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e43 ">
              <p style="margin-bottom:0;">The account ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e37 ">
              <p style="margin-bottom:0;">Price</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e43 ">
              <p style="margin-bottom:0;">The asset price</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e37 ">
              <p style="margin-bottom:0;">Product2Id</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e43 ">
              <p style="margin-bottom:0;">The product line item ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e37 ">
              <p style="margin-bottom:0;">Quantity</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e43 ">
              <p style="margin-bottom:0;">The item quantity</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e37 ">
              <p style="margin-bottom:0;">(Pricelist fields)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e43 ">
              <p style="margin-bottom:0;">Details about the appropriate Vlocity price list</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e37 ">
              <p style="margin-bottom:0;">vlocity_cmt__LineNumber__c</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e43 ">
              <p style="margin-bottom:0;">Line item number</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e37 ">
              <p style="margin-bottom:0;">vlocity_cmt__OneTimeTotal__c</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e43 ">
              <p style="margin-bottom:0;">One-time total charge for the item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e37 ">
              <p style="margin-bottom:0;">vlocity_cmt__RecurringTotal__c</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e43 ">
              <p style="margin-bottom:0;">Recurring total charge for the item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e37 ">
              <p style="margin-bottom:0;">vlocity_cmt__ProvisioningStatus__c</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e43 ">
              <p style="margin-bottom:0;">Provisioning status, such as Active</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e37 ">
              <p style="margin-bottom:0;">vlocity_cmt__PricebookEntryId__c</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e43 ">
              <p style="margin-bottom:0;">Salesforce price book entry ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e37 ">
              <p style="margin-bottom:0;">vlocity_cmt__ServiceAccountId__c</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e43 ">
              <p style="margin-bottom:0;">The service account ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e37 ">
              <p style="margin-bottom:0;">vlocity_cmt__BillingAccountId__c</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e43 ">
              <p style="margin-bottom:0;">The billing account ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e37 ">
              <p style="margin-bottom:0;">vlocity_cmt__AssetReferenceId__c</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e43 ">
              <p style="margin-bottom:0;">The asset reference ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e37 ">
              <p style="margin-bottom:0;">vlocity_cmt__ProductHierarchyPath__c</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e43 ">
              <p style="margin-bottom:0;">The path to the product in the Vlocity product hierarchy.
                Required to render in cards or Industries Cart.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e37 ">
              <p style="margin-bottom:0;" id="comms_fields_for_asset_based_orders__uuid-dfe2ffd6-5234-df17-6482-d494bbbbd1e2_para-idm693140110463328"><a name="comms_fields_for_asset_based_orders__uuid-dfe2ffd6-5234-df17-6482-d494bbbbd1e2_para-idm693140110463328"><!-- --></a>vlocity_cmt__RootItemId__c</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215881e43 ">
              <p style="margin-bottom:0;">The root line item ID. Required to render in cards or Industries Cart.</p>
            </td>

          </tr>
        </tbody>
      </table>