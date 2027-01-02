---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6836d6206f29ad3064a7d7e892e0c1d3c7c50e37a106e51d7c11194c510d2c40
title: Energy Attribute Certificate Purchase
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-energy-attribute-certificate-purchase.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-energy-attribute-certificate-purchase.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c13c76f35570a5c7f32841e02e80557e6d6269c543d353a55ddedc813417cd5
products:
  - Net Zero
---

# Energy Attribute Certificate Purchase

The Energy Attribute Certificate Purchase object represents information about the purchase of energy attribute certificates from the clean energy project supplier.

Here are the calculated fields:

-   **Total Energy Attribute Credits Available (MWh) (TotEnrgyAttrCrAvlMwh)**

    **Input Fields**

    -   Total Energy Attribute Credits Allocated (MWh) (TotEnrgyAttrCrAllocMwh)
    -   Total Energy Attribute Credits Purchased (MWh) (TotEnrgyAttrCrPurchMwh)
    **Calculations**

    Total Energy Attribute Credits Available (MWh)= Total Energy Attribute Credits Purchased (MWh) - Total Energy Attribute Credits Allocated (MWh)


