---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94920c1c1db154ba1ed5c86ba43f4c4b4c6106dea2b02d7049d8ab3909e3b661
title: "Data Source: Promotion Measures with BOM Components"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-promotion-measures-bom-components.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-promotion-measures-bom-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84d48ab9cc18644076fb37d77ee7a9eee055ee510e1363126319c9963a1e577c
products:
  - Consumer Goods
---

# Data Source: Promotion Measures with BOM Components

The `PromotionMeasuresWithBOMComponents` data source allows export of information related to promotion measures at the Bill of Material (BOM) component or product part level in RTR.

Here’s a list of dimensions required for the `PromotionMeasuresWithBOMComponents` data source in the integration metadata report configuration:

-   `accountdimension`
-   `promotiondimension`
-   `productdimension`
-   `kpidimension`
-   `timedimension`
-   `productpartdimension`

-   **[Example](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-example-promotion-measures-bom-components.md)**  


    This sample integration metadata configuration specifies product data at the product part level, and defines the fields from the sObjects to be exported along with the KPIs.


