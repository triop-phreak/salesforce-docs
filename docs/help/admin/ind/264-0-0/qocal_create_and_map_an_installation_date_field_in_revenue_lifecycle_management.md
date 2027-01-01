---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 290f2e6387a401d269ea17019075a093d938c71fb6778f457f4fbd13543f1e59
title: "Example: Map an Installation Date Field"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_create_and_map_an_installation_date_field_in_revenue_lifecycle_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_create_and_map_an_installation_date_field_in_revenue_lifecycle_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 148c4874932560d2782f556da08a61e707de0735cea4c6825319d28b2ff2a453
description: Follow these steps to track a custom InstallationDate__c field across the sales lifecycle.
products:
  - Revenue Cloud
release: "264"
---
# Example: Map an Installation Date Field

Follow these steps to track a custom InstallationDate\_\_c field across the sales lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Add Products

1. Use Object Manager to add InstallationDate\_\_c to Product and Quote Line Item.
2. In Context Service, edit your extended Product Discovery context definition: under the Product node, create an InstallationDate attribute and tag, and map it to InstallationDate\_\_c in ProductDiscoveryMapping.
3. In Context Service, edit your extended Sales Transaction context definition
    1. Under the SalesTransactionItem node, create an InstallationDate attribute and tag.
    2. Map InstallationDate to InstallationDate\_\_c on QuoteLineItem in QuoteEntitiesMapping.
    3. Create a cross-context attribute mapping in ProductDiscoveryContextMapping from ProductDiscoveryContext.Product.InstallationDate to Sales Transaction context definition.SalesTransactionItem.InstallationDate.

## Deep Clone for Quote Line Items

1. Confirm InstallationDate\_\_c exists on Quote Line Item with read or edit field-level security.
2. In Context Service, locate Sales Transaction context definition under Standard Definitions and select **Extend**.
3. In your extended Sales Transaction context definition, navigate to the QuoteLineItem node and create a per-field InstallationDate attribute and tag, configured for both Input and Output.
4. Under Map Data, map the InstallationDate attribute to QuoteLineItem.InstallationDate\_\_c, mark the mapping as **Default**, and activate the definition.

## Quote to Order

1. Add InstallationDate\_\_c to Quote Line Item and Order Item.
2. In your extended Sales Transaction context definition, under the SalesTransactionItem node, create an InstallationDate attribute and tag.
3. Map InstallationDate to InstallationDate\_\_c on QuoteLineItem in QuoteEntitiesMapping and on OrderItem in OrderEntitiesMapping.
4. Set SalesTransaction as the default mapping and activate.

## Quote to Contract and Order to Contract

1. Add the InstallationDate\_\_c custom field to the Quote, Order, and Contract objects, as well as to the Quote Line Item and Contract Item Price objects for line-level mapping.
2. In your Context Definition, create the InstallationDate attribute and tag under the SalesTransaction and Contract nodes, and also under the SalesTransactionItem and ContractItemPrice nodes for line-level mapping.
3. Add sObject mappings in QuoteToContractSlsTrxnMapping, OrderToContractSlsTrxnMapping, and ContractNodeMapping.
4. In the ContractToSalesTxnMapping intra-context mapping, map the InstallationDate attribute from the SalesTransaction and SalesTransactionItem source nodes to the Contract and ContractItemPrice target nodes, mark the mapping as default, and activate the Context Definition.

## Quote Line Item to Contract Item Price

Add the field to Quote Line Item and Contract Item Price. Then, update the Sales Transaction context definition.

1. Use Object Manager to add InstallationDate\_\_c to QuoteLineItem and ContractItemPrice.
2. In Context Service, edit your Sales Transaction context definition.
    1. Under the SalesTransactionItem and ContractItemPrice nodes, create an InstallationDate attribute.
    2. Under the SalesTransactionItem and ContractItemPrice nodes, create an InstallationDate tag.
    3. To map InstallationDate to InstallationDate\_\_c, add a QuoteLineItem object mapping in QuoteToContractSlsTrxnMapping.
    4. To map InstallationDate to InstallationDate\_\_c, add a ContractItemPrice object mapping in ContractNodeMapping.
    5. To map InstallationDate from SalesTransactionItem node to InstallationDate on the ContractItemPrice node, create a mapping in ContractToSalesTxnMapping.
        
        ContractToSalesTxnMapping is an intra-context mapping. Select the Context Definition object next to the mapping as well. Then, map from source (SalesTransactionItem node) to target (ContractItemPrice node).
    6. Set SalesTransaction as the default mapping on the extended SalesTransactionContext and then activate it.

## Order to Asset

Add the field to Order Item and Asset Action Source.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Custom field mapping from Order to Asset Action Source is only available for Agentforce Revenue Cloud.

1. Use Object Manager to add InstallationDate\_\_c to Order Item and Asset Action Source.
2. In your extended Sales Transaction context definition, create the InstallationDate attribute and tag under SalesTransactionItem and AssetActionSource.
3. Map InstallationDate\_\_c on OrderItem in OrderEntitiesMapping and on AssetActionSource in AssetEntitiesMapping.
4. Create a mapping from AssetActionSource.InstallationDate to SalesTransactionItem.InstallationDate in AssetToSalesTransactionMapping, mark as default, and activate.

## Amend, Renew, Cancel

Add the field to Quote Line Item, Order Item and Asset State Period. Then, update the Sales Transaction context definition.

1. Add InstallationDate\_\_c to Quote Line Item, Order Item, and Asset State Period.
2. Create the InstallationDate attribute and tag under SalesTransactionItem and AssetStatePeriod. Verify that no Mapped Context Node value is set on the parent Asset node.
3. Map InstallationDate\_\_c in QuoteEntitiesMapping, OrderEntitiesMapping, and AssetEntitiesMapping.
4. Create bidirectional cross-context mappings in SalesTxnItmToAssetStatePrdMap and AssetStatePrdToSalesTxnItmMap, mark as default, and activate.

## Map Custom Fields between AssetActionSource and Quote Line Item Detail or Order Item Detail

When quotes or orders include detail lines, map custom fields on the detail node so asset action source records store the detail-line field values.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Configure the detail-line mapping in addition to the item-level mapping. To cover standard lines and detail lines, configure the SalesTransactionItem mapping and the SalesTransactionItemDetail mapping.

1. In Object Manager, add a custom field with the API name InstallationDate\_\_c on Quote Line Item Detail or Order Item Detail, and on Asset Action Source.
2. In Context Service, edit the Sales Transaction context definition.
    1. Under the SalesTransactionItemDetail node, create an attribute and a tag for InstallationDate\_\_c.
    2. Under the AssetActionSource node, create an attribute and a tag for InstallationDate\_\_c.
3. To map InstallationDate\_\_c to the quote or order object, add a mapping on the SalesTransactionItemDetail node in QuoteEntitiesMapping or OrderEntitiesMapping.
4. To map InstallationDate\_\_c to the Asset Action Source object, add a mapping on the AssetActionSource node in AssetEntitiesMapping.
5. Create a mapping between the InstallationDate\_\_c in AssetActionSource and SalesTransactionItemDetail in the Order to Asset mapping called AssetToSalesTransactionMapping.
6. Create a mapping between the InstallationDate\_\_c in SalesTransactionItemDetail and AssetActionSource in the Amend, Renew, Cancel mapping called SalesTransactionToAssetMapping.