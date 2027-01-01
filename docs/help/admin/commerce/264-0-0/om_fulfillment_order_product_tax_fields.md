---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9830e0a11aab9f410ea55ca0f85606bb851d7034159fe3fef0d680db73f047ac
title: Fulfillment Order Product Tax Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_fulfillment_order_product_tax_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_fulfillment_order_product_tax_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af3cd2bff10ebab707a36b640e1862710520ae0a0cc1dbb2dce831f976d7c5ac
description: The Fulfillment Order Product Tax object represents the tax on a fulfillment order product or fulfillment order product adjustment. It’s associated with an order product tax summary.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Fulfillment Order Product Tax Fields

The Fulfillment Order Product Tax object represents the tax on a fulfillment order product or fulfillment order product adjustment. It’s associated with an order product tax summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Fulfillment Order Product Tax object.

 
| Field Label | Description |
| --- | --- |
| Amount | The amount of tax represented by the fulfillment order product tax. |
| Description | The description of the adjustment. |
| Fulfillment Order Product Adjustment | If this object represents the tax on an adjustment, this value is the fulfillment order product adjustment to which the tax applies. If this value is null, the adjustment applies to a fulfillment order line item. |
| Order Product Tax Line Item Summary | The order product tax line item summary associated with the order summary that corresponds to the fulfillment order line item to which the tax applies. |
| Rate | The tax rate used to calculate the amount. |
| Tax Effective Date | The date on which the Amount was calculated. Important because the tax rate can change over time. |
| Type | Indicates whether the amount is actual or estimated. |

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")