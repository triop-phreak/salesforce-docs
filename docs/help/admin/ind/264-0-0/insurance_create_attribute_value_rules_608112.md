---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 212373e0ccc844ccdb0ef3f492ac870262d2761f2797cf9c294953611cd70715
title: Create Attribute Value Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_attribute_value_rules_608112.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_attribute_value_rules_608112.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1923bc37d68201cf5c0b4a5eb1aa91bf9c956d3c4f1269f45440b7e818f112c1
description: Use Attribute Value Rules to determine if and when an attribute value is visible to users.
products:
  - Insurance
release: "264"
---
# Create Attribute Value Rules

Use Attribute Value Rules to determine if and when an attribute value is visible to users.

Attribute value rules are only applicable for attributes that have multiple discrete values, like currency and text dropdowns. Attribute Value Rules apply to a specific value on one attribute.

You can create the following types of attribute value rules:

- Hide
    
    Hides this attribute value from users if the rule evaluates to true.

The color of the Rules icon indicates whether a rule has been applied to an attribute. If the Rules icon next to the attribute value is black, there are no rules defined. If the Rules icon is blue, one or more rules are assigned to the attribute value.

1. Click the Rules icon on your attribute value.
2. Click the **Add a Rule** link.
3. In the **Type** field, choose **Hide**.
4. Enter the rule in the **Expression** field.
    
    For example, you want to hide an attribute value of $40 when the value of the Copay attribute (a different attribute in this product) equals 40.
    
    Use the % character to create variables. The formula for this example looks like this:
    
    `%productCode.attributeCode%="40"`.
    
    If the Product Code for the Large Group Health product is `LGH`and the Attribute Code for Copay is `copay`, the code in the expression looks like this:
    
    ![Illustrates a sample expression code block.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/rulesattributevalue.bmp)
    
    When the rule evaluates to true, the $40 attribute value is hidden from users.