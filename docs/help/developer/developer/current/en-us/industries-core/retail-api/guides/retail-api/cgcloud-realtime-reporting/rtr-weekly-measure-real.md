---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2daf26ea78734b2b4db0a624b945c023093eb8455ceb394946d3f6e78616561
title: "Data Source: WeeklyMeasureReal"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-weekly-measure-real.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-weekly-measure-real.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ac78d7b183b9acc4d552dfee6764c48ce0a5af1299572d8866465a434985010
products:
  - Consumer Goods
---

# Data Source: WeeklyMeasureReal

This section provides sample code snippets for the integration metadata JSON with the data source. The following example shows the datasources configuration payload for _WeeklyMeasureReal_.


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

