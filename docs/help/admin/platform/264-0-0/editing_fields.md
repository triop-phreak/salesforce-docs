---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d036001b51d2d3617a05445bfeec890fbcaedc28da9eb8a595a83e21ac22984
title: Edit a Custom Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/editing_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.editing_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51501e1efd4a7c3eaeab0d2eaf2f73e0ec1809dc7ba38030456b9cbd77fc7743
description: You can modify the field attributes of a custom field. The attributes vary according to the field data type.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Edit a Custom Field

You can modify the field attributes of a custom field. The attributes vary according to the field data type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: all editions</p>
              <p style="margin-bottom:0;">Standard Objects aren’t available in
                <strong>Database.com</strong>
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199189e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199189e65 ">To create or change fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199189e65 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

1. From the management settings for the field’s object, go to Fields & Relationships.
2. Click the field’s name, then click **Edit**.
3. Modify the field attributes. The attributes differ depending on the field type.
    
    If you’re editing a picklist, you can change its definition and its values. For picklist settings, see [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&release=264.0.0&type=5 "Add new values or rename existing values in a custom picklist from the fields area of an object. If the picklist uses a global picklist value set, you can change its values only by editing the global value set. Your changes affect all picklists that inherit their values from that global value set.").
    
    To change the type of this custom field, see [Change the Custom Field Type](https://help.salesforce.com/s/articleView?id=platform.customize_fieldtype.htm&release=264.0.0&type=5 "You can modify the data type of a custom field. For example, you can change a field from Text to Text Area (Long).").
4. Optionally, define custom help text for the field.
5. For lookup and master-detail relationship fields, optionally define a lookup filter.
6. For formula fields, click **Next** to modify the formula.
7. In Enterprise, Unlimited, Performance, and Developer Editions, click **Next** to set the field-level security for the field.

Keep these considerations in mind when you edit a custom field.

- Editing fields can require changing a large number of records at once. To process these changes efficiently, your request can be queued and you receive an email notification when the process has been completed.
- To customize the way a custom object’s related list appears on a parent record’s detail page, edit the parent record’s page layout. For example, if you want to edit which fields appear on a custom object’s related list on accounts, you would edit the account page layout.
- You can’t change the Field Name if a custom field is referenced in Apex.
- When editing fields for accounts, opportunities, cases, contacts, or custom objects, check for any criteria-based sharing rules that use the field in the rules. A field change can affect which records are shared.

#### See Also

- [Define Default Field Values](https://help.salesforce.com/s/articleView?id=platform.fields_defining_default_values.htm&release=264.0.0&type=5 "Define a default value for a field. Use a formula to generate dynamic values or constants for static values.")
- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&release=264.0.0&type=5 "Salesforce lets you personalize your object model with features like custom fields, page layouts, and validation rules. Depending on which experience of Salesforce you have enabled, these customizations are located in different areas of Setup.")