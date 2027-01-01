---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d8814fcb0bdab8a62a7b9e466ad8966cd360e37464ee4602db13b3ed1d68b3d
title: Data Expressions for Commerce Order Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_components_expressions_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_components_expressions_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c979c7ca67375385147e62f3a9b31b6343200fc8515dc6d1a6a0d1abab5af02e
description: Use these data expressions in any component on the order summary details page of your B2B store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Data Expressions for Commerce Order Components

Use these data expressions in any component on the order summary details page of your B2B store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

- {!Order.Details.orderSummaryId}
- {!Order.Details.status}
- {!Order.Details.orderNumber}
- {!Order.Details.orderedDate}
- {!Order.Details.createdDate}
- {!Order.Details.totalAmount}
- {!Order.Details.ownerId}
- {!Order.Details.currencyIsoCode} {!Order.Details.AccountId.text}
- {!Order.Details.ActiveProcessExceptionCount.text}
- {!Order.Details.fields.BillingStreet.text}
- {!Order.Details.fields.BillingAddress.text}
- {!Order.Details.fields.BillingEmailAddress.text}
- {!Order.Details.fields.BillingPhoneNumber.text}
- {!Order.Details.fields.BusinessModel.text}
- {!Order.Details.fields.ChangeOrderId.text}
- {!Order.Details.fields.BillingCity.text}
- {!Order.Details.fields.CloneSourceId.text}
- {!Order.Details.fields.BillToContactId.text}
- {!Order.Details.fields.BillingCountry.text}
- {!Order.Details.fields.CreatedById.text}
- {!Order.Details.fields.CreatedDate.text}
- {!Order.Details.fields.CurrencyIsoCode.text}
- {!Order.Details.fields.Description.text}
- {!Order.Details.fields.ExternalReferenceIdentifier.text}
- {!Order.Details.fields.TotalFeeAmount.text}
- {!Order.Details.fields.TotalFeeTaxAmount.text}
- {!Order.Details.fields.TotalFeeAmountWithTax.text}
- {!Order.Details.fields.TotalAdjustedFeeAmount.text}
- {!Order.Details.fields.TotalAdjustedFeeTaxAmount.text}
- {!Order.Details.fields.BillingGeocodeAccuracy.text}
- {!Order.Details.fields.LastModifiedById.text}
- {!Order.Details.fieldslastModifiedDate.text}
- {!Order.Details.fieldsLastReferencedDate.text}
- {!Order.Details.fields.LastViewedDate.text}
- {!Order.Details.fields.BillingLattitude.text}
- {!Order.Details.fields.BillingLongitutde.text}
- {!Order.Details.fields.TotalAdjDistAmount.text}
- {!Order.Details.fields.TotalAdjDistTaxAmount.text}
- {!Order.Details.fields.TotalAdjDistAmountWithTax.text}
- {!Order.Details.fields.TotalFeeAdjDistAmount.text}
- {!Order.Details.fields.TotalFeeAdjDistTaxAmount.text}
- {!Order.Details.fields.TotalFeeAdjDistAmtWithTax.text}
- {!Order.Details.fields.OrderLifeCycleType.text}