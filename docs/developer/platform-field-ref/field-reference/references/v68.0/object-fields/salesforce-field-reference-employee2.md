---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b6f075a9720573062312ab6f2022bb24d26579dd8aaa6338496c74c52b6df40
title: Employee2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-employee2.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-employee2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc6fc3a8821e4042d583f1ad0f1ef011cc0d6b81e88cad10220b312252ed12b2
products:
  - Salesforce Platform
---

# Employee2

Represents an employee within a company or an organization. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Employee2](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_employee2.htm) in the *Object Reference for the Salesforce Platform* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AlternateEmail`|Alternate Email|email| |80| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmployeeNumber`|Employee Number|string| |20| | |
|`EmployeeStatus`|Employee Status|picklist| |40| | |
|`EmployeeType`|Employee Type|picklist| |255| | |
|`EmploymentType`|Employment Type|picklist| |40| | |
|`ExternalSourceName`|External Source Name|string| |255| | |
|`FederationIdentifier`|Federation Identifier|string| |255| | |
|`Id`|Employee ID|id| |18| | |
|`InternalOrganizationUnitId`|Internal Organization Unit ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`StatusEndDate`|Status End Date|datetime| | | | |
|`StatusStartDate`|Status Start Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |

## Employee2History

History for tracked fields of Employee2.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Employee2Id`|Employee ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Employee History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

