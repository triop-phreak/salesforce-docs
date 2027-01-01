---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d56656c4df5a8f3c27af54f0020305df2eb2e519fd654c5494d47da3b22401e7
title: Before you Begin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_before_you_begin_extending_your_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_before_you_begin_extending_your_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd900d953947c0cd2d8c4ce261aa676366f1784add160f0a1194147a3a05fc34
description: "Complete these requirements before configuring your extended transactions:"
products:
  - Revenue Cloud
release: "264"
---
# Before you Begin

Complete these requirements before configuring your extended transactions:

- Turn on Context Service in Salesforce Setup.
- Verify Permissions: Make sure that you have the Context Service Admin and Manage Revenue Cloud permissions to extend definitions.
- Assign Pricing Permissions: Assign the Salesforce Pricing Design Time User permission to edit pricing procedures.
- Set Security: Configure field-level security for all fields you intend to extend so they map correctly.
- Grant Access: Provide read access to source custom fields and edit access to destination custom fields to help APIs to populate data.
- Review Mapping Paths: Confirm that your business process aligns with supported mapping flows, such as Product to Quote Line or Order to Asset.

## Required Custom Field Mappings by Feature

Use this consolidated matrix to identify the exact Context Definition, node, mapping name, and direction required for each Revenue Cloud feature.

    
| Feature | Context Definition | Source and Target Objects | Node and Mapping | Direction and Notes |
| --- | --- | --- | --- | --- |
| Browse Catalog and Configuration | Extended ProductDiscoveryContext and Sales Transaction context definitions | Product2 to QuoteLineItem or OrderItem | Product to SalesTransactionItem through ProductDiscoveryContextMapping | Cross-context mapping with Input and Output direction. Twin mapping supports custom fields only. |
| Deep Clone | Extended Sales Transaction context definition | QuoteLineItem to QuoteLineItem | QuoteLineItem node with per-field attribute and sObject mapping | Extend the active Sales Transaction context definition and map custom QuoteLineItem fields so they copy during a Deep Clone. Verify that your quote process actively uses the extended definition. |
| Import Quote Lines | Extended Sales Transaction context definition | CSV or external input to QuoteLineItem | SalesTransactionItem in QuoteEntitiesMapping | Set direction to Input and Output. The mapping must be active and marked as the Default mapping. |
| Transaction Line Editor Field Editing | Extended Sales Transaction context definition | QuoteLineItem or OrderItem between UI and database | SalesTransactionItem in QuoteEntitiesMapping and OrderEntitiesMapping | Requires bidirectional Input and Output mapping plus Edit field-level security for values to persist in the Transaction Line Editor. |
| Quote to Order | Extended Sales Transaction context definition | Quote to Order and QuoteLineItem to OrderItem | SalesTransaction and SalesTransactionItem in QuoteEntitiesMapping and OrderEntitiesMapping | Uses intra-context sObject mapping. Cross-context mapping isn't required. |
| Quote to Contract and Order to Contract | Extended Sales Transaction context definition | Quote or Order to Contract, and QuoteLineItem to ContractItemPrice | ContractNodeMapping and ContractToSalesTxnMapping | Maps source SalesTransaction and SalesTransactionItem objects to target Contract and ContractItemPrice objects. |
| Order to Asset Assetization | Extended Sales Transaction context definition | OrderItem to AssetActionSource, and OrderItemDetail to AssetActionSource | AssetEntitiesMapping and AssetToSalesTransactionMapping | You can't map directly to the Asset object. Don't set the Mapped Context Node on the parent Asset node. |
| Amend, Renew, Cancel | Extended Sales Transaction context definition | AssetStatePeriod to and from QuoteLineItem or OrderItem | SalesTxnItmToAssetStatePrdMap and AssetStatePrdToSalesTxnItmMap | Requires bidirectional cross-context mapping. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note You can't map a QuoteLineItem or OrderItem object to an Asset object.