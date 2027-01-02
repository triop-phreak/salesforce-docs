---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28bab61a4d9971b64ea49636be83e8733cacf78aa20f4c36d6def3dad91afd85
title: Product Qualification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-product-qualification-intro.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-product-qualification-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f08b3867dfae0cf159c76dfc6967dbdd1239d8fac361115af01dd2a100648540
products:
  - Life Sciences
---

# Product Qualification

Use these resources to get the products that qualify for a territory.

A product qualifies for a territory when both of these conditions are true.

- It has an active Product Territory Detail Availability record for the territory, with usage type Life Sciences and purpose Visit.
- It doesn't have an active Territory Exclusion record in Product Territory Availability for the territory.

A product is restricted for an account when a Life Science Product Account Restriction record exists for that account. The record is scoped to the specified territory or to no territory. Account restrictions are applied to the products returned for each account. They aren't applied to the territory-level list of qualified product IDs.

Qualified product IDs can be Life Science Marketable Product IDs or Product2 IDs.

-   **[Qualified Products (POST)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/resources/connect-resources-qualified-products.md)**  


    Get the IDs of the products that qualify for a territory.

-   **[Filtered Qualified Products (POST)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/resources/connect-resources-filtered-qualified-products.md)**  


    Check whether the specified products qualify for a territory, and get the IDs of the products that do.
