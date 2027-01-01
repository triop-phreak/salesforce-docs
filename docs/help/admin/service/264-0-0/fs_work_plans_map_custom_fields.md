---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06d4b75024a856e69e6e75358a512ed11057f015ccb592dc0f15b75e770360c0
title: Map Fields for Work Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_work_plans_map_custom_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_work_plans_map_custom_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6a679bb64139513fefd867b631763be4d19d68b435dcd017c44d10700e11377
description: Learn how standard fields for work plans are mapped from templates and how to map custom fields.
products:
  - Field Service
release: "264"
---
# Map Fields for Work Plans

Learn how standard fields for work plans are mapped from templates and how to map custom fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55428e73">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55428e73 ">To customize work plans custom field mapping:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55428e73 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

Standard fields for work plan templates, work step templates, and work plan template entries are automatically mapped to work plans and work steps. The mapping of these fields can’t be changed. The standard fields that are mapped from work plan templates to work plans are Name, Description, and Execution Order. The fields that are mapped from work step templates and work plan template entries to work steps are Action Definition, Action Type, Description, Execution Order, Name, and Work Plan Execution Order.

You can also add custom fields to work plan templates, work step templates, and work plan template entries so that your workers have all the information they need to efficiently and accurately complete their work. You can then map which fields to copy from the templates to a work plan or work step record.

1. [Add custom fields](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_lex.htm&type=5&language=en_US) to the work plan template / work step template / work plan template entry and to the work plan / work step.
2. From Setup, in the Quick Find box, enter Work Plans. On the Custom Field Mapping card in Work Plans Settings, select which custom field values to include from templates in work plans and work steps. You can:
    
    1. Map custom fields from work plan templates to work plans.
    2. Map custom fields from work step templates and work plan template entries to work steps.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note You can’t delete a custom field mapped to a work plan or a work step.
3. Save your work. When work plans are generated, the custom fields are copied from the templates to the work plan and work steps of a work order or work order line item.
    
    In the Field Service mobile app, custom fields that take numerical inputs show plus and minus buttons only if the custom field name starts with Quantity. All other custom fields that take numerical inputs show a text box.

- **[Guidelines for Mapping Custom Fields for Work Plans](https://help.salesforce.com/s/articleView?id=service.fs_work_plans_map_custom_fields.htm&release=264.0.0&type=5)**  
    Learn the best practices for mapping custom fields from templates to work plans and work steps. Mapping custom fields helps your front-line workers retain important information that they use to complete their work.

## Guidelines for Mapping Custom Fields for Work Plans

Learn the best practices for mapping custom fields from templates to work plans and work steps. Mapping custom fields helps your front-line workers retain important information that they use to complete their work.

- Map any of these field types to custom fields of the same data type.
    - Formula
    - Auto Number
    - Checkbox
    - Currency
    - Date
    - Date / Time
    - Email
    - Geolocation
    - Number
    - Percent
    - Phone
    - Picklist
    - Multi-select Picklist
    - Text
    - Text Area
    - Text Area (Long)
    - Text Area (Rich)
    - Text (Encrypted)
    - Time
    - URL
- Each target field can have one source field mapped to it.
- You can map Auto Number fields to field types Text or Text Area.
- You can map Text and Text Area fields to custom field types of Text, Text Area, Text Area (Long), and Picklist. If you map to a Picklist field, the picklist must be unrestricted.
- You can map custom Picklist fields to custom field types of Text, Text Area, and Picklist (unrestricted), but not Text Area (Long).
- When mapping between Picklist and Text fields, if the source field value is longer than the target field allows, your data truncates.
- You can map custom lookup fields to custom lookup fields pointing to the same object.
- When mapping source entity custom fields (Work Plan Templates / Work Step Templates / Work Plan Template Entries), the selected target entity custom field (Work Plan / Work Step) must be of equal or greater length.
- You can’t delete mapped custom fields from the source entity or the target entity. To delete a field, remove its mapping first.
- You can’t change the field type of a mapped field. To change a field’s type, remove its mapping first.
- You can’t uninstall a package that references fields included in Work Plans Custom Field Mapping. Before uninstalling the package, remove any mappings of referenced fields.
- When mapping custom number, currency, or percent fields, the target field must have the same length and number of decimal places.
- Don’t map custom formula fields to other formula fields or any other type of field.