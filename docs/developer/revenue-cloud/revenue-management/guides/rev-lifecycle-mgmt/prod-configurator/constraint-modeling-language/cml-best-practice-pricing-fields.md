---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b05aaa8791b8b4195e5fef038c875dfe76fe358a311bf78a8a0bd4c6b625bf2
title: "Pricing Fields: Don't Reference Pricing Fields in CML"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-best-practice-pricing-fields.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-pricing-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43e328128ba995fdf8329078e09602ea15fd23f6949ea6e7bc0a9901a82ca98d
products:
  - Revenue Cloud
---

# Pricing Fields: Don't Reference Pricing Fields in CML

Pricing fields, such as ListPrice and NetUnitPrice, aren't supported in CML and shouldn't be used in constraint models.

Pricing fields, such as ListPrice, NetUnitPrice, and others, are not supported in CML and should not be used in constraint models. CML is designed to enforce configuration logic for products, not to perform pricing calculations. Attempting to reference or manipulate pricing fields in CML code leads to errors and unexpected behaviors in the constraint engine. Use dedicated pricing or calculation mechanisms outside of the CML constraint model for such functionality.
