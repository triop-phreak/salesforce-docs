---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2436c2e4a94dc7a009285834ce42d0afac0bd8cd5c84f521d61e0a446988c6ef
title: Naming Convention Patterns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_harmonize_center_naming.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_center_naming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3a3e1b37825ba259d4a933423d0d34e218a45d7ecad38868980f5e5e1d2286b
description: In the distraction-filled world of a digital marketer, clarity is important. Therefore, when using different marketing platforms, digital marketers often name an activity with all the information in the name. Proper naming allows them to differentiate between the different campaigns, and understand campaign goals and details at a glance without having to look elsewhere.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Naming Convention Patterns

In the distraction-filled world of a digital marketer, clarity is important. Therefore, when using different marketing platforms, digital marketers often name an activity with all the information in the name. Proper naming allows them to differentiate between the different campaigns, and understand campaign goals and details at a glance without having to look elsewhere.

Digital marketers usually abide by a certain structure or naming convention for the campaign name. Creating a naming convention pattern deconstructs your dimension, which is in a naming convention form, and creates harmonized dimensions for each segment of your naming convention. A naming convention usually consists of the main details and contains a delimiter.

For example, in this naming convention each color represents an attribute and an underscore is used as the delimiter. The naming convention can be divided into four attributes: Car Name, Car Category, Promotion Name, and Site.

![example of naming conventions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_naming.png)

Here’s a video about naming convention patterns:

- **[Create a Naming Convention Pattern](https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_center_naming_create.htm&release=264.0.0&type=5)**  
    Create a naming convention pattern to deconstruct your dimension, which is in a naming convention form, and create harmonized dimensions for each segment of your naming convention. A harmonized dimension acts like any regular calculated dimension and can be used in the platform, for example in reports.
- **[Manage and Monitor Harmonized Dimensions](https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_center_dimensions.htm&release=264.0.0&type=5)**  
    After harmonized dimensions are created, they appear in a list so you can easily manage them. Add classifications and validations, see previews, find and replace in bulk, and more.
- **[Multi-Delimiter Patterns and Structure Compliance](https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_center_multidelimiter.htm&release=264.0.0&type=5)**  
    A multi-delimiter pattern contains different types of delimiters in a pattern, such as an underscore, colon, and comma. Structure compliance determines how and when extractions take place. With a single delimiter pattern, an extraction occurs only for dimension values that adhere to the pattern’s exact structure. For example, dimensions that have the same number of positions as the dimension that you’re currently creating this pattern for. When working with multi-delimiter patterns, the logic is different.