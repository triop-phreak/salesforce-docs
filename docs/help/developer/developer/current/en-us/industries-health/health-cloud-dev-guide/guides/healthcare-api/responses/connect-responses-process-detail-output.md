---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02abc55d2ef9256faf95488d1db934ca7f2f9763b928e8c8482c68e4ebfe08d1
title: Process Detail Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-process-detail-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-process-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb31eb42bca1db4215686318dbcc80d49826fbbc4ac798ac678c7c442317ef98
products:
  - Health
---

# Process Detail Output

Represents the Identity Verification Process Detail record.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`apexClassName`|String|The Apex class name.|Small, 54.0|54.0|
|`dataSourceType`|String|The data source type. Possible values are:<ul><li>External<br/>In API version 54.0, an external data source type isn’t supported.</li><li>Salesforce</li></ul>|Small, 54.0|54.0|
|`optionalVerifierCount`|Integer|The minimum number of optional verifiers that must be checked.|Small, 54.0|54.0|
|`searchObjectName`|String|The API name of the object on which search is performed.|Small, 54.0|54.0|
|`searchResultFilter`|String|The conditions used to filter search results. For example, if the search is to be performed only on person accounts, use `isPerson = true`.|Small, 54.0|54.0|
|`searchResultSortOrder`|String|The values used to sort and order search results. For example, if you want to sort the results by policy date and arrange them in a descending order, use `PolicyDate__c Desc`|Small, 54.0|54.0|
|`searchResultUniqueIdField`|String|The unique identifying field of the selected search result.|Small, 54.0|54.0|
|`searchSequenceNo`|Integer|The search sequence number.|Small, 54.0|54.0|
|`searchType`|String|Indicates whether the search is text-based or object-based. <br/>Note: In API version 54.0, object-based search isn’t supported.|Small, 54.0|54.0|
|`verificationProcessFieldList`|[Verification Process Field List Output](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-verification-process-field-list-output.md)|List of verification process fields.|Small, 54.0|54.0|

