---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2084affb72bc41c9f2b085b27a38b7b2aa919186713ee4466d0d4f3262ed179
title: Define Picklist Values for the Categories and Status Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/ideas_edit_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.ideas_edit_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d38e37ac59b91f74e39dfca9438af55686678d9ba80b888f148757951298ff69
description: For zone members to assign categories to an idea or view an idea's status, the Ideas administrator must define picklist values for the Categories and Status fields.
products:
  - Service Cloud
release: "264"
---
# Define Picklist Values for the Categories and Status Fields

For zone members to assign categories to an idea or view an idea's status, the Ideas administrator must define picklist values for the Categories and Status fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25513e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25513e54 ">To define picklist values: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25513e54 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

For zone members to assign categories to an idea or view an idea's status, the Ideas administrator must define picklist values for the Categories and Status fields. These fields are available only in an Ideas community and not in an Answers community.

Categories are administrator-defined values that help organize ideas into logical subgroups within a zone. The View Category dropdown list on the Ideas tab lets users filter ideas by category. The Categories picklist on the Post Ideas page lets users add categories to their ideas.

An idea's status helps zone members track the progress of the idea. For example, “Under Review”, “Reviewed”, “Coming Soon”, and “Now Available” are common status values an administrator can define and assign to ideas. An idea's status appears next to the idea's title for all zone members to see.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note If the Category field is displayed (instead of Categories), then your zone members can assign only a single category to an idea. To allow them to assign multiple categories to an idea, from Setup, enter Ideas Settings in the Quick Find box, then select **Ideas Settings** and enable Categories.

To define picklist values for the Categories and Status standard fields:

1. From Setup, enter Ideas in the Quick Find box, then select **Fields**.
2. From the management settings for ideas, go to Fields.
3. Click **Edit** next to the Categories or Status standard field.
4. On the picklist edit page, click **New** to add new picklist values to the standard field. You can also edit, delete, reorder, and replace picklist values.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)
    
    Note After you add picklist values to the Categories or Status field, the field requires at least one picklist value. If the field has more than one picklist value, you can delete values until there’s one remaining.
5. Add one or more picklist values (one per line) in the provided text area.
6. Select the zones that you want to include the new picklist values.
7. Save your changes.
8. To specify a default value for the Categories or Status fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)
    
    Note Don’t use the **Edit** link on the Fields page to specify a default value for Categories or Status. You can specify a default value only from the Zone Detail page.
9. To display an idea's status to zone members, select the Status field and drag it to the Additional Information section. You can find this field from Setup by entering Ideas in the Quick Find box, then selecting **Fields**.After you select this checkbox, you can assign a status to any idea when you post a new idea or edit an existing idea.

#### See Also

- [Manage Ideas](https://help.salesforce.com/s/articleView?id=service.ideas_admin.htm&release=264.0.0&type=5 "Learn how to manage Ideas.")
- [Select Picklist Values and Defaults for a Zone](https://help.salesforce.com/s/articleView?id=service.ideas_add_category.htm&release=264.0.0&type=5 "After you define picklist values for the Categories and Status fields, you can add and remove picklist values from these fields on a per-zone basis and specify a default value.")
- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&type=5&language=en_US)