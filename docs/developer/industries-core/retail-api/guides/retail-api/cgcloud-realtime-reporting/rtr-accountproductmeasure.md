---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66a1fbd03235ef20f65fcef5d29cd8ebf13dc2e8ebe6f0f1f14b37da54daa148
title: "Data Source: AccountProductMeasure"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-accountproductmeasure.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-accountproductmeasure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbe615d33f7bde6f7b14634cfda47331603d6325350661abd18241672e188e3f
products:
  - Consumer Goods
---

# Data Source: AccountProductMeasure

This example provides details on the integration metadata JSON with the data source. The following example shows the datasources configuration payload for _AccountProductMeasure_.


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

