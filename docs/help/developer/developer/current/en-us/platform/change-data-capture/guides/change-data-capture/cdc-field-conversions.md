---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77567dd0a56ab28eb2217a688e5a285575ed4fe1eaf6723f9f98c39d707082eb
title: Change Events for Custom Field Type Conversions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-field-conversions.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-field-conversions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fed98aa16f3c7e51c3e5f125b9e82f4af90d73ec48f915caa0d3586d4d3b952
products:
  - Salesforce Platform
---

# Change Events for Custom Field Type Conversions

When you change the type of a custom field, a change event or gap event is generated for data changes for some conversions. Other conversions, such as those that preserve or truncate field values, don't generate events.

-   **[Conversions That Generate a Change Event](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-field-conversion-single-event.md)**  


    When converting a custom field type to another type that isn’t compatible, field data is lost and is set to null in records corresponding to the object. One change event is generated for all the affected records, and the event message contains no record fields.

-   **[Conversions That Generate a Gap Event](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-field-conversion-gap-event.md)**  


    A gap event is generated for all the affected records for some field conversions from Picklist. The change event header of the gap event message contains information about the records, including the record IDs and a change type of `GAP_UPDATE`.

-   **[Conversions That Don’t Generate Events](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-field-conversion-no-events.md)**  


    No change or gap events are generated for custom field type conversions that preserve or truncate field data, and for conversions between Picklist and Text fields.


**See Also**  


-   [*Salesforce Help*: Change the Custom Field Type](https://help.salesforce.com/articleView?id=customize_fieldtype.htm)
-   [*Salesforce Help*: Notes on Changing Custom Field Types](https://help.salesforce.com/articleView?id=notes_on_changing_custom_field_types.htm)
-   [*Salesforce Help*: Custom Field Types](https://help.salesforce.com/articleView?id=custom_field_types.htm)

