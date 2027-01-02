---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 671a2adf84bf7b90b6aebae73a5c106cedd13e26d0017129bef5a6ee4e0e897c
title: Data 360 In Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/datacloudinapex/datacloudinapex.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/datacloudinapex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4367e5f30c9d1d4a7b49855a99fd1546957f50ddc8c6a0b7b8b2cc075ff36b84
products:
  - Salesforce Platform
---

# Data 360 In Apex

You can use Apex with Data 360 objects, with constraints and considerations that are detailed in this topic. Further, you can mock SOQL query responses for Data 360 data model objects (DMOs) in Apex testing by using SOQL stub methods and a test class.

## Using SOQL in Apex with Data 360 Objects

Static SOQL is supported with Data 360 data model objects (DMOs) as a more direct alternative to using either dynamic SOQL or ConnectAPI. Additionally, SOQL queries against DMOs using Apex `Database.QueryLocator` or in FOR loops is supported in API version 61.0 and later. In versions earlier than 61.0, only the first 201 records are returned. Batch Apex is blocked against DMOs when using `QueryLocators`, but is supported when using `Iterable`.

**warning:** Running SOQL queries against DMOs can result in Data Services credits being consumed from your Data 360 subscription. For more information on how usage is billed, see [Data 360 Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm). Use caution when using FOR loops, query locators, recursion, or any mechanism that can result in multiple queries to Data 360.

A static SOQL query against Data 360 from Apex is considered a callout and is subject to the same restrictions as HTTP callouts from Apex. For example, if there is pending DML, this sample code can result in an unexpected exception with this message: `UnexpectedException: A callout was unsuccessful because of pending uncommitted work related to a process, flow, or Apex operation. Commit or roll back the work, and then try again.`



```apex
insert as user new Account(Name='Test');
List<ssot_Account_dlm> dmo1 = [Select Id from ssot_Account_dlm WITH USER_MODE];

```

Apex cursors support SOQL queries against Data 360 objects. Use Apex cursors as performant alternative to Batch Apex for working with large query result sets. See [Apex Cursors](https://developer.salesforce.com/docs/platform/apex-dev/references/apexcursors/apex-cursors.md).

## Security Considerations

You must consider field- and record-level access when using Apex with Data 360 data model objects (DMOs). DMOs in all data spaces are accessible from Apex in system mode, even when a permission set for the data space isn’t explicitly assigned. Read-only object-level access checks are supported if the user has access to the data space. There’s currently no support for field-level security or for record-level access control. Apex features, such as WITH USER_MODE describe calls, and `Security.stripInaccessible()`, can check only object-level access for DMOs.

Starting with API version 61.0, you can get information on a specific DMO using `SObjectType.getDescribe()`. There’s no field-level security to be enforced because all fields on DMOs that are accessed by field describes and security model checks are read only. You can’t use `Schema.getGlobalDescribe()` to discover exposed DMOs. Instead, use the `Schema.describeSObjects(List<String>)` method with the known DMO API names.

This example uses static SOQL with the _UnifiedIndividual\_\_dlm_ Data 360 object.



```apex
//Static SOQL example
List<UnifiedIndividual__dlm> unifiedIndividuals = [
      SELECT
        Id,
        ssot__FirstName__c,
        ssot__LastName__c,
        ssot__Email__c,
        ssot__SkyMilesBalance__c,
        ssot__MedallionStatus__c
      FROM UnifiedIndividual__dlm
      WHERE ssot__CompanyId__c = :companyId
      WITH USER_MODE];


```

- **[Mock SOQL Tests for Data 360 Data Model Objects](https://developer.salesforce.com/docs/platform/apex-dev/references/datacloudinapex/mocksoqltestsfordmos.md)**


    You can mock SOQL query responses for Data 360 data model objects (DMOs) in Apex testing by using the new SOQL stub methods and a new test class. Use static or dynamic SOQL queries against DMOs and return mock records in a testing context.
