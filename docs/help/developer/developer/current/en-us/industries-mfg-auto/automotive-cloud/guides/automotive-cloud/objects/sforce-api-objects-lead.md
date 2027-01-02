---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9cc9b1592a8e0a1bef0f3eb913b76d4065e7b7da7eefaa730c91126bbee200c
title: Automotive Cloud Fields on Lead
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-lead.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-lead.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 932f9b2d7a22a7d18c2eeed2cc0c617d4a461d5ac83d681d5ff8e6062f43162e
products:
  - Automotive
---

# Automotive Cloud Fields on Lead

Standard fields extend the Lead object for use in Automotive Cloud to represent information about the time frame during which a lead is interested in a transaction.

**See Also**  


-   [*Object Reference for the Salesforce Platform*: Lead](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_lead.htm)

## Fields

### `EarliestInterestDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The earliest date from which the lead is interested in purchasing or selling the item. This field is available in API version 56.0 and later.

### `LatestInterestDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The latest date by which the lead is interested in purchasing or selling the item. This field is available in API version 56.0 and later.

