---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85d63ee55c85ac01e08ab1b2766105381817b83d4ecb9d131612c0b4b821993b
title: "Data Source: AccountMeasure"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-accountmeasure.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-accountmeasure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a27c1632b709772dd47a432ea8c2a0f5edcdc238a5a63a29ba845b4c0219927
products:
  - Consumer Goods
---

# Data Source: AccountMeasure

This example provides details on the integration metadata JSON with the data source. This example provides details on the integration metadata JSON with the data source. The following example shows the datasources configuration payload for _AccountMeasure_.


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

