---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d036022d7a4fcd694e0cf6027c2556b68913608ed06ab99fa5aff0f0b3143f4
title: getGroupMembers Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-getgroupmembers-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-getgroupmembers-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0b2d8e7e27f7355991213a3680b4cbf93c9dc879b0d0b471ae11bfdd0e2b19c
products:
  - Industry Solutions
---
# getGroupMembers Method

Returns a set of paginated member-records within a group.



## Class






## Input Parameters



| Parameter | Required                    | Description                                                                                                                                                                                                                                 |
| --------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| parentId  | Required                    | Opportunity ID.                                                                                                                                                                                                                             |
| contextId | Required                    | Parent cart Id (Master/Enterprise Quote/Order Id)                                                                                                                                                                                           |
| groupId   | Required                    | Group Id                                                                                                                                                                                                                                    |
| pageSize  | Optional: Defaults to 20    | Page size for pagination.                                                                                                                                                                                                                   |
| offset    | Optional: Defaults to 0     | Offset for pagination                                                                                                                                                                                                                       |
| cartType  | Optional: Defaults to Quote | Quote or Order                                                                                                                                                                                                                              |
| filters   | Optional                    | Consists of Field to search on and the sub-string value to search against, separated by colon(:). Supports multiple such sets, separated by comma(,). Example: "vlocity_cmt**LoadProfile**c:SMB%20Low,vlocity_cmt**IsKeyAtPremises**c:true" |
| sortBy    | Optional                    | Field to sort on along with the sort order. Example: “vlocity_cmt**PremisesId**r.vlocity_cmt**StreetAddress**c ASC”                                                                                                                         |

## Output Parameters

| Parameter | Description                           |
| --------- | ------------------------------------- |
| result    | JSONResult containing member records. |

## Example Input Data



```
{"offset":0,"pageSize":20,"contextId":"0Q00b000000znTYCAY","parentId":"0060b00000vGbYbAAK","groupId":"a4M0b000002CWMaEAO","cartType":"Quote"}
```

## Example Output Data



```
{"totalSize":1,"records":[{"displaySequence":-1,"h_cpq_ecomm__ServicePointId__r":{"Name":"May06_Acc01-Premise - ServicePoint - 4","h_cpq_ecomm__PremisesId__r":{"h_cpq_ecomm__PostalCode__c":"30080","h_cpq_ecomm__City__c":"San Francisco","h_cpq_ecomm__StreetAddress__c":"lone Street","Name":"May06_Acc01-Premise"},"h_cpq_ecomm__IsKeyAtPremises__c":false,"h_cpq_ecomm__LoadProfile__c":"SMB Low","h_cpq_ecomm__MarketIdentifier__c":"Identifier - 38.79059592238243 - 4","h_cpq_ecomm__ActivationDate__c":"2020-05-09","h_cpq_ecomm__UtilityProvider__c":"Other","h_cpq_ecomm__VoltageLevel__c":"Low","h_cpq_ecomm__AverageMonthlyUsage__c":6364,"h_cpq_ecomm__OperationArea__c":null,"Id":"a3h0b00000CwSUFAA3"},"Id":{"value":"a4o0b000000VN98AAG","previousValue":null,"originalValue":null,"messages":[],"label":null,"hidden":null,"fieldName":null,"editable":null,"dataType":null,"alternateValues":null,"actions":{}},"h_cpq_ecomm__MemberType__c":{"value":"ServicePoint","previousValue":null,"originalValue":null,"messages":[],"label":null,"hidden":null,"fieldName":null,"editable":null,"dataType":null,"alternateValues":null,"actions":{}},"h_cpq_ecomm__LockedBy__c":{"value":null,"previousValue":null,"originalValue":null,"messages":[],"label":null,"hidden":null,"fieldName":null,"editable":null,"dataType":null,"alternateValues":null,"actions":{}},"h_cpq_ecomm__LockedFor__c":{"value":null,"previousValue":null,"originalValue":null,"messages":[],"label":null,"hidden":null,"fieldName":null,"editable":null,"dataType":null,"alternateValues":null,"actions":{}},"h_cpq_ecomm__AsyncOperation__c":{"value":null,"previousValue":null,"originalValue":null,"messages":[],"label":null,"hidden":null,"fieldName":null,"editable":null,"dataType":null,"alternateValues":null,"actions":{}},"h_cpq_ecomm__QuoteGroupId__c":{"value":"a4M0b000002CWMaEAO","previousValue":null,"originalValue":null,"messages":[],"label":null,"hidden":null,"fieldName":null,"editable":null,"dataType":null,"alternateValues":null,"actions":{}},"h_cpq_ecomm__ServicePointId__c":{"value":"a3h0b00000CwSUFAA3","previousValue":null,"originalValue":null,"messages":[],"label":null,"hidden":null,"fieldName":null,"editable":null,"dataType":null,"alternateValues":null,"actions":{}}}]}
```
