---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec1a7cc15ea56ef980765bac74c95da24536855b342d49c3939a9dbcb7ee3cce
title: CalendarView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-calendarview.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-calendarview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79a7a44c58ca47d364188622d6602827e5aa9c7c4cda6f253a1dc0304b73b079
products:
  - Salesforce Platform
---

# CalendarView

These calendars can be created and assigned to users other than the creator. Available calendars include object, shared, public, resource, and user list calendars. Object calendars represent a calendar based on a Salesforce object, either standard or custom. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CalendarView](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_calendarview.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Color`|Color|string| |6| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DateHandlingType`|Date Handling Type|picklist| |255| | |
|`DisplayField`|Display Field|string| |255| | |
|`EndField`|End Field|string| |255| | |
|`FillPattern`|Fill Pattern|string| |50| | |
|`Id`|Calendar ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDisplayed`|Is Displayed|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ListViewFilterId`|List View ID|reference| |18| | |
|`Name`|Calendar Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PublisherId`|Publisher ID|reference| |18| | |
|`SobjectType`|sObject Type|picklist| |255| | |
|`StartField`|Start Field|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## CalendarViewShare

Sharing for CalendarView.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

