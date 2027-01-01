---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f119f0d4c4433486f368611d1288ceb858bc3e2aa74b2254e6b30bd5eec6f8d5
title: Signature Capture Key Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_signature_capture_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_signature_capture_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3372c8da3e73c2c1f0b79a0eed6d5f986424986cb29de9e4894aea33fb39b2ba
description: Set up and capture signatures during business processes such as orders, contracts, or daily reports, by Using Signature Capture objects.
products:
  - Consumer Goods
release: "264"
---
# Signature Capture Key Objects

Set up and capture signatures during business processes such as orders, contracts, or daily reports, by Using Signature Capture objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The image shows the objects that manage signatures.

![Objects under Signature Capture](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_signature_keyobjects.png)

  
| Object | API Name | Description |
| --- | --- | --- |
| Account | Account | Information on customers with whom you conduct business. An account can be a retailer, distributor, wholesaler, or consumer. |
| Advanced Order | cgcloud\_\_Order\_\_c | Header details of an order that contains references to a visit, customer, order, and delivery date. |
| Approval Code | cgcloud\_\_Approval\_Code\_\_c | Use approval codes for DSD for warehouse checkers or cashiers to authenticate critical business transactions from the user such as inventory check-out or cash-check-in. |
| Signature | cgcloud\_\_Signature\_\_c | Signature of a user and its attributes such as the name of the signatory, order, tour, and user. Use this object to associate a signature with a signature template and signature flow step. |
| Signature Attribute | cgcloud\_\_Signature\_Attribute\_\_c | Attribute and attribute value for a signature. For example, Name, Customer Id, and Amount are the attributes that appear with a signature during order-taking and order review. |
| Signature Flow Step | cgcloud\_\_Signature\_Flow\_Step\_\_c | Sequence of required signatures associated with a signature template. |
| Signature Template | cgcloud\_\_Signature\_Template\_\_c | Template to create and define the general characteristics of a signature such as description, location, attribute set (shown while capturing or reviewing a signature in an order or invoice), and sales org. |
| Tour | cgcloud\_\_Tour\_\_c | Tour details such as the date of the tour, tour notes, vehicle, and route details. You can create a tour from a route (van-sales tour) or independently. |
| User | User | Specific business roles for a sales org. Users conduct retail activities based on the defined role (for example: sales rep or supervisor). |