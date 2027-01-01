---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa7610b9c93370772e787c01589cb01bb2dcd1873d290dd351515675ad513acb
title: Categorization Rule Sets for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_dynamic_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_dynamic_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c1e0eeb72986862638390c63f3d17ff863b2494b82ad8eed4b8f4a6f437a8f1
description: Rule-based categorization assigns products to specific categories automatically by using rule sets. To create a rule set, use attributes, operators, and values to define the conditions a product must meet to belong to a particular category.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Categorization Rule Sets for B2C Commerce

Rule-based categorization assigns products to specific categories automatically by using rule sets. To create a rule set, use attributes, operators, and values to define the conditions a product must meet to belong to a particular category.

## How Rule Sets Work

In B2C Commerce, a rule set is a collection of categorization criteria that products must meet to qualify for a category. B2C Commerce doesn’t automatically assign new products that fit the criteria. You create and run rule sets in the **Categorization Rules** tab, which appears only on non-production instances. Rule-based categorization has a processing limit of 100,000 products per category.

Rule sets use standard attributes, which are predefined characteristics that you can apply across products. Not every standard attribute appears as an option when you create rule sets and define conditions for categorizing products. Attributes that don't appear include deprecated and to-be-deleted attributes, attributes that can't be queried (except text and HTML attributes), attributes that store images, passwords, money, or quantities, and the UUID attribute.

You configure rule set logic with the AND and OR operators:

- Conditions within a rule set use AND by default. A rule set can have a maximum of 10 conditions.
- Rule sets for a category use OR by default. A category can have a maximum of five rule sets.

For example, in B2C Commerce, you want to add all Brand-XYZ products with the word Retro in their product name to a Clearance category. You also want to add all Brand-XYZ products available online until 1/1/2027 to the same Clearance category. You need two rule sets to create the Clearance category.

Rule Set 1   
| Attribute | Operator | Value |
| --- | --- | --- |
| Brand | Equals | XYZ |
| Product Name | Contains | Retro |

OR

Rule Set 2   
| Attribute | Operator | Value |
| --- | --- | --- |
| Brand | Equals | XYZ |
| Online to | Less Than | 1/1/2027 |

## Operators for Rule Set Conditions

In B2C Commerce, use operators as filter criteria to assign products to categories. Greater Than and Less Than apply to number and date attributes only.

  
| Operator | Description | Example |
| --- | --- | --- |
| Equals | The field value matches the specified value exactly. This operator selects only products that have the exact color "Red." | Product Color equals "Red" |
| Not Equals | The field value doesn't match the specified value. This operator selects products that don't have the color "Red." | Product Color not equals "Red" |
| Contains | The field value includes the specified value anywhere in the field. This operator selects products whose name contains the word "Phone." | Product Name contains "Phone" |
| Starts With | The field value starts with the specified value. This operator selects products whose name starts with "Smart." | Product Name starts with "Smart" |
| Is Defined | The field isn’t empty or null. This operator selects products that have a description. | Product Description defined |
| Is Not Defined | The field is empty or null. This operator selects products that don't have a description. | Product Description isn't defined |
| Is One Of | The field value matches one of the specified values. This operator selects products where the color is either "Red," "Blue," or "Green." | Product Color is one of "Red," "Blue," "Green" |
| Not One Of | The field value doesn't match any of the specified values. This operator selects products where the color isn’t "Red," "Blue," or "Green." | Product Color isn't one of "Red," "Blue," "Green" |
| Greater Than | The field value is later than or higher than the specified value. This operator selects products that go online after the specified date or that exceed the specified number. | Online from greater than 1/1/2027 |
| Less Than | The field value is earlier than or lower than the specified value. This operator selects products that go online before the specified date or that fall below the specified number. | Online to less than 1/1/2027 |

- **[Create a Rule-Based Categorization Rule Set for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_dynamic_categorization_rule.htm&release=264.0.0&type=5)**  
    Create a rule set in B2C Commerce to assign products to a category automatically. Each rule set uses attributes, operators, and values to select the products.
- **[Exclude a Product from a Rule-Based Categorization Rule Set for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_exclude_a_product_from_a_rule.htm&release=264.0.0&type=5)**  
    Exclude a product from a B2C Commerce rule set when it matches the rule but doesn't belong in the category.