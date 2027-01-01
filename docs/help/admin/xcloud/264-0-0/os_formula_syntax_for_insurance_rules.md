---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c766caf46d3fc42945284022748b9f4853f342ab496d0b9fb6e2a6c6284fc14
title: Formula Syntax for Insurance Rules (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_formula_syntax_for_insurance_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_formula_syntax_for_insurance_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60c70f3af7c5961a631fb0ca97d80400191361ba84f6d08724b6d0665b74eccd
description: For the managed package runtime, you use formulas when you Create Eligibility Rules, Create Underwriting Rules, or Create State Transition Rules. See Using the Expression Engine for more information. Formulas for insurance rules must return TRUE or FALSE.
products:
  - Omnistudio
release: "264"
---
# Formula Syntax for Insurance Rules (Managed Package)

For the managed package runtime, you use formulas when you Create Eligibility Rules, Create Underwriting Rules, or Create State Transition Rules. See Using the Expression Engine for more information. Formulas for insurance rules must return TRUE or FALSE.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The syntax for formulas in insurance rules is:

`productCode.attributeCode with operators and/or literals and/or functions`

For details about the functions and operators that you can use in formulas, see the [Function Reference](https://help.salesforce.com/s/articleView?id=xcloud.os_function_reference.htm&release=264.0.0&type=5 "For the managed package runtime, use these operators and functions in Omnistudio Data Mappers and Integration Procedures, and in Vlocity Intelligence, eligibility rules, underwriting rules, state rules, and calculation procedures.").