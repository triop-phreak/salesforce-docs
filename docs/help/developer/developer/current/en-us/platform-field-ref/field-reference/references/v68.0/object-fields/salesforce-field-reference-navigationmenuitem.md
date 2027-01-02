---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9fdd60bfd2a54e1504221383649ffd352039fdf2ffd7ea40290439db759430c
title: NavigationMenuItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-navigationmenuitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-navigationmenuitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1a8fb7dfded6603ed85aeccb0f7056e97a669a9c5110d6a48232fb11a327d33
products:
  - Salesforce Platform
---

# NavigationMenuItem

Represents a single menu item in a NavigationLinkSet. Use this object to create, delete, or update menu items in your Experience Cloud site’s navigation menu. This object is available in API version 35.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [NavigationMenuItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_navigationmenuitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessRestriction`|Access Restriction|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefaultListViewId`|List View ID|reference| |18| | |
|`DraftRowId`|Navigation Menu Item ID|reference| |18| | |
|`Id`|Navigation Menu Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Label`|Label|string| |50| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NavigationLinkSetId`|Navigation Link Set ID|reference| |18| | |
|`ParentId`|Navigation Menu Item ID|reference| |18| | |
|`Position`|Position|int|9| | | |
|`Status`|Publish Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Target`|Target|string| |255| | |
|`TargetPrefs`|Target Preferences|picklist| |255| | |
|`Type`|Navigation Menu Item Type|picklist| |255| | |

