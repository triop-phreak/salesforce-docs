---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1644f82e87183aa57681f895de807470dfb422ac2178bbaa7d350ade67307bb5
title: "Data Source: WeeklyMeasureInt"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-weekly-measure-int.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-weekly-measure-int.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdb0c3278af7a7a2868a3d43508e289dc602201b311bdc302e91befe390b62aa
products:
  - Consumer Goods
---

# Data Source: WeeklyMeasureInt

This section provides sample code snippets for the integration metadata JSON with the data source. The following example shows the datasources configuration payload for _WeeklyMeasureInt_.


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

