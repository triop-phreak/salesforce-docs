---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae843f898dfcc89ef7666407dd2dfd63edc65420a576183ecbadf9984df6b060
title: Insurance Policy Details (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/resources/connect-resources-get-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-get-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5aa8f25cee1bc48da9b95eb858d1d27b8e1cb0c13bf29b342336769cdb2f12de
products:
  - Insurance
---

# Insurance Policy Details (GET)

Get the context ID and the insurance policy details. This includes related assets, participants, and coverages. Use query parameters to request additional information.

## Resource

`{policyId}`, `{fieldSetIds}`, and `{fieldSetId}` are placeholders.


```nolang
/connect/insurance/policies/{policyId}?_qs=contextOnly=true
```


```nolang
/connect/insurance/policies/{policyId}?_qs=expand[attributes]=true

```


```nolang
/connect/insurance/policies/{policyId}?_qs=expand[attributes]=true&expand[surcharges]=true
```


```nolang
/connect/insurance/policies/{policyId}?_qs=expand[additionalFields][fieldSet][$in]={fieldSetIds}
```


```nolang
/connect/insurance/policies/{policyId}?_qs=expand[additionalFields][fieldSet][$eq]={fieldSetId}
```


```nolang
/connect/insurance/policies/{policyId}?_qs=expand[additionalFields][fieldSet][$eq]={fieldSetId};contextOnly=true
```


```nolang
/connect/insurance/policies/{policyId}?_qs=expand[additionalFields][fieldSet][$eq]={fieldSetId};expand[attributes]=true

```


```nolang
/connect/insurance/policies/{policyId}?_qs=expand[additionalFields][fieldSet][$eq]={fieldSetId};expand[attributes]=true&expand[surcharges]=true
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTxx0000000001GAA
```


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTSG000000233R4AQ?_qs=expand[attributes]=true
```


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTxx0000000001GAA?_qs=expand[attributes]=true&expand[surcharges]=true
```


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTSG000000233R4AQ?_qs=contextOnly=true
```


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTSG000000233R4AQ?_qs=expand[additionalFields][fieldSet][$in]=0IXSG000001ADt34AG,0IXSG000001AUp34AG
```


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTSG000000233R4AQ?_qs=expand[additionalFields][fieldSet][$in]=0IXSG000001ADt34AG,0IXSG000001AUp34AG;contextOnly=true
```


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTSG000000233R4AQ?_qs=expand[additionalFields][fieldSet][$in]=0IXSG000001ADt34AG,0IXSG000001AUp34AG;expand[attributes]=true
```


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTxx0000000001GAA?_qs=expand[surcharges]=true
```

## Available Version

63.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`connectDynamicParameters`|Map\<String,String>|Map of connect dynamic parameters.|Optional|63.0|

## Response Body for GET

[Get Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-get-policy-output.md)

