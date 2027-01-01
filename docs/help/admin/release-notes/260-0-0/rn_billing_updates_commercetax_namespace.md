---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ace5716bd6bce48fb2ebcaacd4d588eeab51582d6dd185202c25ce9d9ab42100
title: CommerceTax Namespace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_billing_updates_commercetax_namespace.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_updates_commercetax_namespace.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f2bd538e3fd9b0f1402975eebfbaa40eeca3e835e871d9d2e7d381bb519c7ac
description: The CommerceTax namespace has enhancements that eliminate rounding errors during the calculation of total tax for an invoice.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# CommerceTax Namespace

The CommerceTax namespace has enhancements that eliminate rounding errors during the calculation of total tax for an invoice.

## Changed Method in Existing Class

Capture taxes at the invoice header level

Use the new `isHeaderTaxRequested` property in the `CalculateTaxRequest` class.

#### See Also

- [_Revenue Cloud Developer Guide_: CommerceTax Namespace](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_namespace_commercetax.htm)