---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c72099cf5eaa9d25e8276c963d79c685432b93b3c0b2477abc8de5925ea272ba
title: getParameters()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/pagereference/apex-system-pagereference-getparameters.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-getparameters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fab2598c80d4925af63dd7311e48cf5d7c9395ae51818d380c48e73c8357b226
products:
  - Salesforce Platform
---

# getParameters()

Returns a map of the query string parameters for the PageReference; both POST and GET parameters are included. The key string contains the name of the parameter, while the value string contains the value of the parameter.

## Signature

`public Map<String, String> getParameters()`



## Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md), [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md)>

## Usage

This map can be modified and remains in scope for the PageReference object. For instance, you could do:


```apex
PageReference.getParameters().put('id', myID);
```

Parameter keys are case-insensitive. For example:


```apex
Assert.areEqual(
    ApexPages.currentPage().getParameters().get('myParamName'), 
    ApexPages.currentPage().getParameters().get('myparamname'));
```

