---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c81737b5c8c101b68a598cf60d3ff7d2b2d21c1d1179566d990d39203f6c150d
title: "Commerce: Web Store Network Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-webstorenetwork.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-webstorenetwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d6ca9b254fad7fdb52315dded689fbe0675a97632cb3456545cbdf602988df4
products:
  - Data 360
---
# Commerce: Web Store Network Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMOs) in Data 360. WebStoreNetwork data represents the relationship between a web store and an experience site.

## DLO to DMO Mapping

These data mappings relate to the WebStoreNetwork object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field          | DLO Field Data Type | DMO             | DMO Field Name       |
| ------------------ | ------------------- | --------------- | -------------------- |
| Created Date       | date                | WebStoreNetwork | Created Date         |
| Last Modified Date | date                | WebStoreNetwork | Last Modified Date   |
| Site ID            | reference           | WebStoreNetwork | Website              |
| Store ID           | reference           | WebStoreNetwork | Web Store            |
| Store Site ID      | reference           | WebStoreNetwork | Website Web Store ID |
