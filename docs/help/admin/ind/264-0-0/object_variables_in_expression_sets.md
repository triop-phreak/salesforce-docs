---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b37cb135b78c9721b6a6efc075e2ce24197d43664bd1a7b8539f503a7acd2b7f
title: Object Variables in Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/object_variables_in_expression_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.object_variables_in_expression_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5782bd94fc4ac33e7b5fa24d74492b89083932962de7dba06bbef92fa6cc01f4
description: Use fields from objects as variables in an expression set. To use object fields as variables in expression sets, the fields must have field aliases defined. You can either use the field aliases available in your org, or have your admins create aliases for the objects fields that you plan to use in an expression set. Aliases are relevant and user-friendly names that are created for underlying source object fields. Field aliases are grouped under an object alias. Object and field aliases are created in Setup and are categorized by a usage type and usage subtype. When you create or modify an expression set, the field aliases related to the expression set’s usage type and usage subtype are available to you as variables in the expression set.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Object Variables in Expression Sets

Use fields from objects as variables in an expression set. To use object fields as variables in expression sets, the fields must have field aliases defined. You can either use the field aliases available in your org, or have your admins create aliases for the objects fields that you plan to use in an expression set. Aliases are relevant and user-friendly names that are created for underlying source object fields. Field aliases are grouped under an object alias. Object and field aliases are created in Setup and are categorized by a usage type and usage subtype. When you create or modify an expression set, the field aliases related to the expression set’s usage type and usage subtype are available to you as variables in the expression set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

With object field aliases, the hierarchy of the underlying source field in the object is separated from the object's alias. This separation makes the creation of aliases that are relevant to your industry’s requirement easy.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example An expression set finds the nearest emergency service for a patient. To calculate the distance from the patient's address to the closest emergency service, the expression set uses the PostalCode field from the Account object. The admin creates the alias, Patient, for the Account object, and another alias, ZipCode, for the PostalCode field in the Account object. The ZipCode alias maps to the Account.Contact.Address.PostalCode field. With this mapping, when you build an expression set, you avoid scanning through the hierarchy of the fields in the Account object to get to the PostalCode field. You select Patient as the object alias, and all its field aliases are available to you. You then select the field alias Patient.ZipCode. When the expression set runs, the underlying PostalCode field from the Account object is considered.

- **[Object and Field Alias Considerations](https://help.salesforce.com/s/articleView?id=ind.object_field_alias_considerations.htm&release=264.0.0&type=5)**  
    Let’s look at some points to consider when you create, modify, or delete object and field aliases.
- **[Create Source Field Aliases](https://help.salesforce.com/s/articleView?id=ind.create_source_field_aliases.htm&release=264.0.0&type=5)**  
    You can use only object fields that have field aliases as variables in expression sets. Create field aliases from Setup. When you create a field alias, you can group the alias under an existing object alias, or create an object alias and then add the field alias.
- **[Use Source Field Aliases in Expression Sets](https://help.salesforce.com/s/articleView?id=ind.use_field_aliases_in_expression_sets.htm&release=264.0.0&type=5)**  
    Use field aliases to use object fields as variables in expression set conditions.

#### See Also

- [_Salesforce Help_: Supported Data Types in Expression Sets](https://help.salesforce.com/s/articleView?id=ind.bre_supported_data_types_in_expression_sets.htm&release=264.0.0&type=5 "Expression set versions support resources of specific data types. A resource’s data type determines the operators that can be used with the resource.")
- [_Salesforce Help_: Operators and Functions in Expression Sets](https://help.salesforce.com/s/articleView?id=ind.operators_and_functions_in_expression_sets.htm&release=264.0.0&type=5 "Formulas in expression sets support logical, comparison, mathematical, and string operators, and functions for dates and numbers.")