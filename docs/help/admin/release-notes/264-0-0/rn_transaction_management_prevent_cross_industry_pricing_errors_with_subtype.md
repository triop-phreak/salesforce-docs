---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c53aeb52494a3fca2e105578b480f2ef3bfe8d4755ea4cfd2eb7d284bd30d82
title: Limit a Procedure Plan to a Specific Industry
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_transaction_management_prevent_cross_industry_pricing_errors_with_subtype.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_prevent_cross_industry_pricing_errors_with_subtype.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ced2dc5b7a1c9ba21efdd6c3b76e2f687a3e5376022c44289d657e4a572422ce
description: Prevent pricing errors when you have multiple industries in a single org by defining which industry or vertical the procedure plan applies to. Use the new Subtype field to make sure that your plan shows only the pricing procedures matching the specific subtype. Then, when you configure a Life Sciences or Commerce procedure plan, you can add only pricing procedures intended for the selected industry or vertical.
products:
  - Cross Cloud
release: "264"
---
# Limit a Procedure Plan to a Specific Industry

Prevent pricing errors when you have multiple industries in a single org by defining which industry or vertical the procedure plan applies to. Use the new Subtype field to make sure that your plan shows only the pricing procedures matching the specific subtype. Then, when you configure a Life Sciences or Commerce procedure plan, you can add only pricing procedures intended for the selected industry or vertical.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**How:** When you create a procedure plan definition, from the Subtype dropdown list, select the industry or vertical use case.

The Subtype field applies only to Revenue Cloud, with a process type value of Default.

#### See Also

- [_Salesforce Help_: Create a Custom Procedure Plan Definition](https://help.salesforce.com/s/articleView?id=ind.pricing_create_a_custom_procedure_plan_definition.htm&type=5&language=en_US)