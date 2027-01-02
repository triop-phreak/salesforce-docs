---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8764004f5b271028502feda9ae1115b914512089bed32c3dc9196c3a5af07abb
title: Stationary Asset Water Activity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-stationary-asset-water-activity.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-stationary-asset-water-activity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc3ec0f31823c6cce1f08c474f5d9ea47cbcf1877b9da12e84f9dca2eb3eb387
products:
  - Net Zero
---

# Stationary Asset Water Activity

The Stationary Asset Water Activity object represents information about the total volume of water from the water activities, such as withdrawal, consumption, or discharge that are related to the stationary assets.

Here are the calculated fields:

-   **Quantity (m3) (QuantityInM3)**

    **Input Fields**

    -   Quantity (Quantity)
    **Calculations**

    Quantity (m3) = Quantity converted to m3

-   **Cost Per Unit (Cost/m3)**

    **Input Fields**

    -   Total Cost (TotalCost)
    -   Quantity (m3) (QuantityInM3)
    **Calculations**

    Cost Per Unit (Cost/m3) = Total Cost/Quantity (m3)


