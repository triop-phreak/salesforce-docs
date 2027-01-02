---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2df7d744110135ef2a4b70a1b128fcf3e2c93e1081604ce89c5da3485bed8e3
title: Building Size Category
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-building-size-category.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-building-size-category.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 662132899028e40a7403e1575fe9d2ff070a67192d487aa42975e18f5a6b70c1
products:
  - Net Zero
---

# Building Size Category

The Building Size Category object represents the building size filter criteria for the building energy intensity records. The building size filter criteria are stored as a range of floor area sizes from a minimum size to a maximum size, in units of sqft or m². The records can have overlapping minimum-maximum ranges.

Here are the calculated fields:

-   Maximum Size (sqft) (MaximumSizeInSqft)

    **Input fields**

    Size Unit (SizeUnit)

    Maximum Size (MaximumSize)

    If Size Unit = sqft

    Maximum Size (sqft) = Maximum Size

    else

    Maximum Size (sqft) = Maximum Size converted to sqft

-   Minimum Size (sqft) (MinimumSizeInSqft)

    **Input fields**

    Size Unit (SizeUnit)

    Minimum Size (MinimumSize)

    If Size Unit = sqft

    Minimum Size (sqft) = Minimum Size

    else

    Minimum Size (sqft) = Minimum Size converted to sqft


