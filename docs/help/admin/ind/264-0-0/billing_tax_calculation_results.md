---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5de2486c5d842ebf39489950744a183545b1375186371ab8ad21fe39d43e58a
title: Tax Calculation Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_tax_calculation_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_tax_calculation_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93b8e44e508da85823a001b797c6c030a05a6924e53f0cd4a4ebc14f625162e3
description: Understand the tax calculation process for invoices.
products:
  - Revenue Cloud
release: "264"
---
# Tax Calculation Process

Understand the tax calculation process for invoices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

Billing schedules generated for order products inherit tax treatment from the order products. When invoices are generated from billing schedules, the Calculate Tax API is triggered. This API then uses the tax engine specified for the billing schedules' tax treatment to calculate the applicable taxes. Estimated tax is calculated for draft invoices. Actual tax is calculated for posted invoices.

After the tax is calculated, tax details appear on the Invoice Line Tax records. Several fields, such as the ones that drive the calculation and the status of the calculation process, are updated. This table provides a comprehensive list of fields that are populated during and after the tax calculation.

 
| Invoice Line Tax Field | Description |
| --- | --- |
| Tax Amount | The total tax for the related invoice line. This amount is aggregated to the Tax Amount field of the Invoice Line object, which in turn is aggregated to the Total Tax field on the parent Invoice object. |
| Tax Code | The tax code is used to calculate the tax rate for the related invoice line. |
| Tax Document Number | The record in the external tax engine that corresponds to the related invoice line. |
| Tax Effective Date | The date that’s used to calculate the tax amount. |
| Tax Exempt Amount | The amount that's exempted from tax. |
| Tax Name | The name of the applied tax. |
| Tax Rate | The percentage value that’s used for calculating tax. |
| Tax Transaction Number | The record in the external tax engine that corresponds to the transaction that's related to the invoice line. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Use a tax system or a tax vendor that supports certificate management, including certificate validation, compliance with state registrations, lifecycle tracking, and audit trails for tax exemption scenarios. When managing exemption certificates, maintain a matching key between Billing records and the tax system.

- For account-level exemptions, use the Account ID as the reference key.
- For product-level exemptions, use the Product Code from the Product2 record.

During tax calculation, Billing sends account and product information in the tax request. The tax system uses these identifiers to evaluate and apply the appropriate exemption certificates.

#### See Also

- [_Revenue Cloud Developer Guide_: Tax Calculation API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_calculate_taxes.htm)