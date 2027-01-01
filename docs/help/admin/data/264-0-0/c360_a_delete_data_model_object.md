---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf9b35b86807ea543cd29bb29e416f5663998fa1649cf895cbb62aab311aea6d
title: Manage Data 360 Objects and Field Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_delete_data_model_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_delete_data_model_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de3e2b16d514f11ee0584e2ecc7d6fead61c86ad59bf538a8012fced73b5c8ed
description: Edit or remove objects and field mappings associated with a data model object (DMO) or data lake object (DLO). Manage mappings and objects to ensure data accuracy and maintain the integrity of your data model.
products:
  - Data 360
release: "264"
---
# Manage Data 360 Objects and Field Mappings

Edit or remove objects and field mappings associated with a data model object (DMO) or data lake object (DLO). Manage mappings and objects to ensure data accuracy and maintain the integrity of your data model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note You can delete a DMO only if it's a custom object. You can't delete standard objects. Use the trash icon to remove all field mappings to the DMO or to delete the DMO.

![The remove mappings icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Trashcanicon.png)

You can't remove mappings in these scenarios:

- The field mapping referential integrity check fails. When you try to remove a field mapping, Data 360 performs a referential integrity check. This makes sure that downstream dependencies such as identity resolution, calculated insights, and segments aren’t impacted. If the referential integrity check fails for any of the DMO fields that are currently mapped, you can’t remove the field mapping.
- A DMO field maps to only one DLO source. Removing the last mapping leaves the field empty. Because a custom DMO requires at least one active mapping, you must delete the entire DMO.
- The DLO is used in the [source priority](https://help.salesforce.com/s/articleView?id=data.c360_a_reconciliation_rules.htm&type=5&language=en_US) of identity resolution reconciliation rules. You can’t remove the field mapping until you remove these reconciliation rule dependencies.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)
    
    Important This dependency isn’t visible in the error dialog. You must manually confirm it through the Identity Resolution reconciliation rules configuration page.
- The field corresponding to the mapping that you’re trying to remove is used on a Data 360 Lightning page. First, [remove the field from the Data 360 page](https://help.salesforce.com/s/articleView?id=data.c360_a_remove_a_field_mapping_from_customer_data_platform_flexipage.htm&type=5&language=en_US).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)
    
    Important This dependency isn’t visible in the error dialog. You must manually confirm it through the Lightning page configuration tool.

#### See Also

- [_Salesforce Help_: Remove a Field from a Data 360 Page](https://help.salesforce.com/s/articleView?id=data.c360_a_remove_a_field_mapping_from_customer_data_platform_flexipage.htm&release=264.0.0&type=5 "A FlexiPage represents the metadata associated with a Lightning page. A Lightning page is a customizable screen made up of regions containing Lightning components. A Lightning page is created only for derived data model objects (DMO) that have unified objects such as UnifiedIndividual and UnifiedAccount. You can remove a field from the Data 360 page to remove field mappings.")
- [_Salesforce Help_: Segment Membership Data Model Object](https://help.salesforce.com/s/articleView?id=data.c360_a_segment_membership_data.htm&release=264.0.0&type=5 "Each time you publish a segment, a data model object (DMO) is created or updated to store segment membership information. To identify who's included in a segment, use the Segment Membership DMO (type Segment_Membership). If there are no dependencies on the DMO, you can delete segment membership DMOs manually.")

## Delete an Object

The **Delete Object** option removes field mappings from all DLOs that are mapped to the DMO, and then deletes the DMO. While custom objects are fully deleted, standard objects are placed in an inactive state. Inactive standard objects continue to exist in the system and automatically reactivate after a field is re-mapped to them.

This option is unavailable when the DMO has downstream dependencies, such as identity resolution, segments, calculated insights, and activations. You must remove all dependencies before you can delete the object.

![The remove mappings button is unavailable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/deleteobj_enabled1.png)

When at least one of the DMO fields is mapped from a single DLO, the **Remove Mappings** button is unavailable. In this situation, you can delete the object entirely.

## Delete an Object with Dependencies

![The delete object button is unavailable because it has dependencies.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/deleteobj_disabled.png)

When you attempt to delete a DMO with dependencies, Data 360 lists the dependencies you must remove first. This integrity check is performed for each DMO field, not just the DMO. You can also view which data streams use the DMO, but data streams don't prevent deleting an object. After reviewing the dependency list, if you choose to disassociate the current DLO from its mapping to the DMO but not delete the object, click **Remove Mappings** instead of **Delete Object**.

1. To delete a profile DMO, delete all segments related to the DMO.
2. Delete the associated Segment Membership DMOs created by Data 360. Go to the Data Models tab and change the List Views from Mapped to All.
3. Search for the name of the profile DMO that you want to delete. Then, delete both of the associated Segment Membership DMOs.
4. Delete the profile DMO.

## Replace Field Mappings

You can map to a different DLO field if it has the same data type as the DMO field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note You can’t replace field mappings in Developer Edition or sandbox orgs.

1. Select the new DLO and DMO fields you want to map. The new mapping overrides the old one. For example, you can replace the incorrectly mapped DLO field "Last Name" with "First Name" to the same DMO field.
2. Review dependent features to make sure that the DMO fields receive the correct data.

![A replace mapping window with information about changing DLO fields, original and new field mappings, and dependent features to review before saving.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/dmo_replace_mapping.png)