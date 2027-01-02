---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f57ec7321fcee4d033b9f2b6303f5525250b188b0953b893e23646dbcf89c310
title: "Data Source: DailyRealData/DailyIntData"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-daily-realdata.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-daily-realdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d991ad70d4ed6bbc5a3c0ea909be52faa805a2150ae89ee35b51bdff84b83af
products:
  - Consumer Goods
---

# Data Source: DailyRealData/DailyIntData

This section provides sample code snippets for the integration metadata JSON with the data source. The following example shows the datasources configuration payload for _DailyRealData_/_dailyIntData_.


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

