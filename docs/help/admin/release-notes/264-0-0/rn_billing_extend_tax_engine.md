---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdee1a9d627bd0d6e11803622a95d4e20d418af55390fc747b8fafd61dfc6056
title: Extend the Revenue Standard Tax Engine to Match Your Tax Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_billing_extend_tax_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_extend_tax_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7bd41e947d440d709a706e2aea93cd7fec05f64d981b0c2bdcbce5b5584dd9e
description: Apply tax rates based on custom attributes, such as product category, customer attributes, or exemption criteria, without writing Apex code. Extend the Revenue Standard Tax Entries decision table with custom input and output fields, and automatically populate invoice tax line and credit memo tax line fields with matched values.
products:
  - Cross Cloud
release: "264"
---
# Extend the Revenue Standard Tax Engine to Match Your Tax Rules

Apply tax rates based on custom attributes, such as product category, customer attributes, or exemption criteria, without writing Apex code. Extend the Revenue Standard Tax Entries decision table with custom input and output fields, and automatically populate invoice tax line and credit memo tax line fields with matched values.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Advanced or Revenue Cloud Billing license.

**Who:** To create a custom metadata type and custom fields, you need the Tax Admin permission set. To change the decision table, you need the Rule Engine Designer permission set.

**How:** Create custom fields on tax rate, and then create a custom metadata type that maps billing transaction fields to decision table inputs. Clone the Revenue Standard Tax Entries decision table, and add custom input or output columns from tax rate. Then associate the decision table and custom metadata type with your Tax Engine record where the type is set to Revenue Standard Tax Engine.

#### See Also

- [_Salesforce Help_: Configure Tax Rates](https://help.salesforce.com/s/articleView?id=ind.billing_tax_rate_configure.htm&language=en_US)