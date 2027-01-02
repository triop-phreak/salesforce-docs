---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74332bd2481f4d4a1b201b1b0c472ad7b946217aabfc832c60960bb0a69387e8
title: "Data Source: PromotionTacticWeeklyMeasureReal"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-promotion-tactic-weekly-measure-real.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-promotion-tactic-weekly-measure-real.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffb1d60305939f9b2981ca6541f6403a6930b5a13ece986308674a80193b0bf1
products:
  - Consumer Goods
---

# Data Source: PromotionTacticWeeklyMeasureReal

This example provides details on the integration metadata JSON with the data source. This example provides details on the integration metadata JSON with the data source. The following example shows the datasources configuration payload for _PromotionTacticWeeklyMeasureReal_.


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

