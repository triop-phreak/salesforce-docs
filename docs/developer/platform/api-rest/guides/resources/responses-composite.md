---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b214e2f3c9607bb5c8ed0037245428b4499fa511dae6e1d10153b0a0efaa966
title: Composite Response Body
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/responses-composite.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/responses-composite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82544f9fd802ff405b42eb3baa373be4b1df4efe07dedd0ce32dda497f1dd18b
products:
  - Salesforce Platform
---

# Composite Response Body

Describes the result of a Composite request.

## Composite Results

**Properties**

|Name|Type|Description|
|----|----|-----------|
|compositeResponse|[Composite Subrequest Result](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-composite-subrequest-result.md)[]|Collection of subrequest results|

**JSON example**

```nolang
{
   "compositeResponse" : [{
      Composite Subrequest Result      
      },{
      Composite Subrequest Result      
      },{
      Composite Subrequest Result      
   }]
}
```

