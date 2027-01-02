---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ed049268a08d3ccb5161a941fe52bed86a44ddcd95719dba9ecabd3102434a1
title: Process Detail Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-process-detail-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-process-detail-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 724cd2c1441bca504b79c400f02ac4b202e314cb9c792d1cc47dabf97ca2715b
products:
  - Health
---

# Process Detail Input

Input representation of the verification process details.

## Root XML tag

`<processDetailInput>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`apexClassName`|String|The Apex class that’s used to search and verify data in an external system.<br/>Note: Reserved for future use.|Optional|54.0|
|`dataSourceType`|String|The source type of the data. <br/>Possible values are:<br/><ul><li>`Salesforce`</li></ul>|Required|54.0|
|`optionalVerifierCount`|Integer|The number of optional verifiers that must be checked.|Optional<br/>Note: This field is required, if you specify optional verifiers.|54.0|
|`searchObjectName`|String|The name of a Salesforce object or custom object on which the search is performed and data is verified.|Required|54.0|
|`searchResultFilter`|String|A comma-separated list of predefined filter conditions that are used to refine the scope of the search.|Optional|54.0|
|`searchResultSortOrder`|String|The values that are used to sort the search results.|Optional|54.0|
|`searchResultUniqueIdField`|String|The field containing the unique identifier of a record displayed in the search results.|Required|54.0|
|`searchSequenceNo`|Integer|The sequence in which the search is performed and the search result is displayed.|Optional|54.0|
|`searchType`|String|The type of search being performed.<br/>Possible values are:<br/><ul><li>`Text-Based`</li></ul>|Required|54.0|
|`verificationProcessFieldList`|[Verification Process Field Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-verification-process-field-input.md)[]|List of fields necessary to configure the questions that an administrator asks the caller before providing them the information they need.|Required|54.0|

