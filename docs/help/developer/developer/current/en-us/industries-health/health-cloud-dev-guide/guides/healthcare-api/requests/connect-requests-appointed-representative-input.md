---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75b37c731219d5b3eece5f1535b43adbb35c7f59712f4925d16c5d63ba670f45
title: Appointed Representative Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-appointed-representative-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-appointed-representative-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2bd32518b43d9cfbb8085bc2376e8753e8799581e028078c6d253823cddb7fb
products:
  - Life Sciences
---

# Appointed Representative Input

Person who is the appointed representative for the member.

## Root XML tag

`<appointedRepresentative>`

## JSON example


```javascript

{
  "firstName": "Jane",
  "lastName": "Doe"
}
```

## Properties

|Name|Type|Description|Required|Available Version|
|----|----|-----------|--------|-----------------|
|`firstName`|String|First Name of the appointed representative.|No|46.0|
|`lastName`|String|Last Name of the appointed representative.|No|46.0|
|`suffix`|String|Name suffix of the appointed representative.|No|46.0|
|`birthDate`|String|Birth date of the appointed representative.|No|46.0|

**tip:** All the fields in this input are optional. However, it is advisable to provide as much information as possible to find a unique appointed representative record to associate with your care request.

