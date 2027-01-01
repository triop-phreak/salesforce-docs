---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5cea776bfb072fd69d831672e036f3a5d5da46c5a26e03a34a878b3d738f756
title: Creating a Custom Section in a Contract Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_creating_a_custom_section_in_a_contract_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_custom_section_in_a_contract_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b759b1a663c99cf2876eca5d2de5a303cefddb9d48244c15fb6e96bd707f599
description: To create a custom section in a contract template that you intend to generate using batch mode, edit the template using the Document Template Designer.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a Custom Section in a Contract Template

To create a custom section in a contract template that you intend to generate using batch mode, edit the template using the Document Template Designer.

1. In the contract template, create a new custom section. For more information, see [Creating a Custom Section for Vlocity Web Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_custom_section_for_vlocity_web_templates_382744.htm&release=264.0.0&type=5 "Custom sections in Vlocity Web Templates enable you to implement custom logic. If none of the other contract section types meets your business needs, you can define a custom section using an Apex class. You can define the class to do anything you need it to do, but the output must be HTML. The Apex class queries and formats data, and then returns an HTML response that is embedded into the document template.").
2. In the Section Properties area, select Generate in Batch.
3. In the Custom Class area, enter the name of the custom Apex class that you defined above.
4. Save the template.