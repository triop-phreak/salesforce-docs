---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2253dbb7f8e84fec0d61636cddc1e5d0cf69a8c73e29e7f2eaca5570506b0048
title: LeadConvertResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-convertlead-leadconvertresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-convertlead-leadconvertresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d7551e3361580dc3aa3e327d5cc56518cab19420b1bade0e6007951434ed6bf
products:
  - Salesforce Platform
---

# LeadConvertResult

The `convertLead()` call returns an array of LeadConvertResult objects. Each element in the LeadConvertResult array corresponds to the LeadConvert[] array passed as the `leadConverts` parameter in the `convertLead()` call. For example, the object returned in the first index in the LeadConvertResult array matches the object specified in the first index of the LeadConvert[] array.

A `LeadConvertResult` object has these properties.

| Name                     | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------ | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `accountId`              | ID      | ID of the new [Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm) (if a new account was specified) or the ID of the account specified when [`convertLead()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-convertlead.md) was invoked.                                                                                                                                                                   |
| `contactId`              | ID      | ID of the new [Contact](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contact.htm) (if a new contact was specified) or the ID of the contact specified when [`convertLead()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-convertlead.md) was invoked. For information on IDs, see [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616).   |
| `leadId`                 | ID      | ID of the converted [Lead](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_lead.htm). For information on IDs, see [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616).                                                                                                                                           |
| `opportunityId`          | ID      | ID of the new or existing [Opportunity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunity.htm), if one was created or related to the lead when [`convertLead()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-convertlead.md) was invoked. For information on IDs, see [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616).        |
| `relatedPersonAccountId` | ID      | ID of the new or existing related Person [Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm), if one was created or related to the lead when [`convertLead()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-convertlead.md) was invoked. For information on IDs, see [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616). |
| `success`                | boolean | Indicates whether the [`convertLead()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-convertlead.md) call succeeded (`true`) or not (`false`) for this object.                                                                                                                                                                                                                                                                                                                          |
| `errors`                 | Error[] | If an error occurred during the [`create()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-create.md) call, an array of one or more [Error](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#error) objects providing the error code and description.                                                                                                                                                                                                                                      |
