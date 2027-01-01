---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4aae375d68dc0a5fd8f7d4e5718664ee2c3f4c97596d371d3b568f4c696de2ae
title: Add Conditions to Taxes and Fees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_conditions_to_taxes_and_fees_608497.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_conditions_to_taxes_and_fees_608497.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96c57afb5003ec476aa00ce4d46a92f8cc363d7397df7f0cdf27dccccac6c3c9
description: Some taxes and fees may only be applicable to a quote or policy under certain conditions. To make this work, you can add conditions to taxes and fees after you've applied them to root products and child specs.
products:
  - Insurance
release: "264"
---
# Add Conditions to Taxes and Fees

Some taxes and fees may only be applicable to a quote or policy under certain conditions. To make this work, you can add conditions to taxes and fees after you've applied them to root products and child specs.

1. In the **Condition** field, enter the first part of the expression.
    
    The type-ahead feature shows all the available options as you enter the start of the attribute code that will define this expression.
2. Enter an operator.
3. Enter the literal or function that completes the condition.