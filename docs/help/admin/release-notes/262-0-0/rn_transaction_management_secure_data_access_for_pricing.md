---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb863b32f17beb02c0a5267461a590182ed4743d3ac48f5e5dc7f84f1b4f6421
title: Secure Data Access for Pricing with Elevated Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_transaction_management_secure_data_access_for_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_secure_data_access_for_pricing.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f35acd29e44bd992a70316397d4dd8bcece551447c6edcff538e6c95711625ea
description: Have business continuity during sales transaction pricing while protecting sensitive data from unauthorized access. Turn on Elevated Data Access for Pricing Quotes and Orders and Procedure Plan Orchestration for Pricing and restrict fields from the context by using custom Apex hooks. The pricing engine accesses the data internally to make sure that a transaction price is correct, but users without field-level security can’t query, view, or modify the fields used to calculate pricing.
products:
  - Cross Cloud
release: "262"
---
# Secure Data Access for Pricing with Elevated Permissions

Have business continuity during sales transaction pricing while protecting sensitive data from unauthorized access. Turn on Elevated Data Access for Pricing Quotes and Orders and Procedure Plan Orchestration for Pricing and restrict fields from the context by using custom Apex hooks. The pricing engine accesses the data internally to make sure that a transaction price is correct, but users without field-level security can’t query, view, or modify the fields used to calculate pricing.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**How:** In Setup, find and select **Revenue Settings**. Turn on Elevated Data Access for Pricing Quotes and Orders and Procedure Plan Orchestration for Pricing. Then, create an Apex class for your Pricing Procedure Apex hook.

#### See Also

- [_Salesforce Help_: Secure Data Access for Pricing with Elevated Permissions (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.qocal_elevated_data_access_for_pricing.htm&language=en_US)
- [_Salesforce Help_: Customize Your Procedure Plans With Apex Hooks](https://help.salesforce.com/s/articleView?id=ind.pricing_customize_pricing_procedures_with_apex_hooks.htm&language=en_US)