---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c16a30693bc730fc6f6ac7df9b5cff8751ba4658c9d525742e3bccad504aa0ef
title: "Data Source: ProductMeasure"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-product-measure.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-product-measure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67e2c36697c5b5a73bb9d409cfffd645218807eefc6ef6330f12a0ecb211334a
products:
  - Consumer Goods
---

# Data Source: ProductMeasure

This section provides sample code snippets for the integration metadata JSON with the data source. The following example shows the datasources configuration payload for _ProductMeasure_.


```nolang
{
 
 "datasources": [
 
 {
 
 "name": "{{DatasourceName}}"
 
 }
 
 ],
 
 "dimensions": {
 
 "kpidimension": {
 
 "measures": [
 
 {
 
 "name": "ProPlanIncrVolume",
 
 "label": "Planned Incr. Volume"
 
 }
 
 ]
 
 }
 
 },
 
 "exportsettings": {
 
 "csvseparator": ",",
  
 },
 
 "exportfilters": {

 "conditions": []
 }
}

```

