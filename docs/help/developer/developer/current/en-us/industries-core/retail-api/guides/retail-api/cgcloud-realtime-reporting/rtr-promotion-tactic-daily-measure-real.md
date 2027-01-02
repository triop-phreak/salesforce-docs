---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44c1d032676e9a0260b72e4a0d3318e841e96749a88592a560d88f9dfa99cf5f
title: "Data Source: PromotionTacticDailyMeasureReal"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-promotion-tactic-daily-measure-real.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-promotion-tactic-daily-measure-real.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6c26ad77d52373c821f9de656aafc553b1a8a26664483c27281658581da5ce7
products:
  - Consumer Goods
---

# Data Source: PromotionTacticDailyMeasureReal

This example provides details on the integration metadata JSON with the data source. This example provides details on the integration metadata JSON with the data source. The following example shows the datasources configuration payload for _PromotionTacticDailyMeasureReal_.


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

