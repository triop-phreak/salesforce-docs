---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b29cfdd107acbe399a3f9e867308cdfdef8071fd200e860b2fbda79ddd5291f9
title: Manage Custom Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/dev_objectedit.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.dev_objectedit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23098707c4d49816b8ca1cc3d163424f9bc178f5f74de346bba56c6ed760cb31
description: Create, customize, edit, delete, or truncate custom objects to extend the functionality that standard objects, like accounts and contacts, provide.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Manage Custom Objects

Create, customize, edit, delete, or truncate custom objects to extend the functionality that standard objects, like accounts and contacts, provide.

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
            <p>Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>,
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>,
              and <strong>Database.com</strong> editions
            </p>
            <p style="margin-bottom:0;">Managed Packages aren’t available in
              <strong>Database.com</strong>.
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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64608e88">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64608e88 ">To create and edit custom objects:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64608e88 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Your administrator may have created a tab without any help. If you need help to understand how a tab for a custom object works, contact your administrator.

Your object management settings list the custom objects that are defined for your organization. From this list, you can:

- Define a custom object.
- Display detailed information about a custom object.
    
    Optional features you can customize include enabling search and reports, tracking activities, tracking field history, and making the object available for the Salesforce Customer Portal.
- To update the custom object definition, click **Edit** and update the desired fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note The Allow Reports, Allow Activities, and Allow Search fields aren’t locked in Managed - Released and can be changed by the developer in future releases of a managed package.
- To delete a custom object, click **Del**.
- To truncate a custom object, click **Truncate**.
- To view deleted custom objects, click the **Deleted Objects** link. The total number of deleted custom objects for your organization is listed in parentheses.

The detail page of the custom object provides information about various characteristics of the object, including standard fields, custom fields, field history tracking, relationships, custom links, search layouts, page layouts, and object limits. You can:

- Click individual items to display additional detail.
- To delete a custom field, click **Del** next to its name in the Custom Fields & Relationships section.
- Click **More** at the bottom of the page or **View More** below a related list to display more items.
- Click **New** to directly add new items.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note The object limit percentages are truncated, not rounded. For example, if your org uses 95.55% of the limit for a particular customization, the object limit displays 95%.

- **[Deployment Status for Custom Objects and External Objects](https://help.salesforce.com/s/articleView?id=platform.deploying_custom_objects.htm&release=264.0.0&type=5)**  
    Use the Deployment Status setting in the object definition to control when users can see and use the object and its associated custom tab, related lists, and reports.
- **[Create a Custom Object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_parent.htm&release=264.0.0&type=5)**  
    Track and store data that’s unique to your organization. Follow different steps, depending on which Salesforce experience you’re using.
- **[Modify Custom Objects](https://help.salesforce.com/s/articleView?id=platform.customize_custom_objects.htm&release=264.0.0&type=5)**  
    Customize the user interface for your custom objects.
- **[Custom Object Standard Fields](https://help.salesforce.com/s/articleView?id=platform.dev_objectfields.htm&release=264.0.0&type=5)**  
    When you create a custom object, these default fields are automatically assigned to the object.
- **[Delete Custom Objects](https://help.salesforce.com/s/articleView?id=platform.dev_deleting_custom_objects.htm&release=264.0.0&type=5)**  
    When you delete a custom object, Salesforce doesn’t add it to the Recycle Bin. Instead, deleted objects appear in the Deleted Objects list for 15 days. During this time, the object and its data are soft deleted, meaning you can restore or permanently erase (hard delete) the object and its data. After 15 days, the object and its data are automatically hard deleted.
- **[Manage Deleted Custom Objects](https://help.salesforce.com/s/articleView?id=platform.dev_managing_deleted_custom_objects.htm&release=264.0.0&type=5)**  
    Deleted custom objects appear in the Deleted Objects list for 15 days. During this time, you can choose to permanently delete the object and its data, or you can undelete them. If you undelete a custom object, some manual cleanup can be required to restore list views and other customizations that use the object.
- **[Considerations for Truncating Custom Objects](https://help.salesforce.com/s/articleView?id=platform.dev_object_trunc_overview.htm&release=264.0.0&type=5)**  
    It’s important to understand what truncating an object does before you use it to remove records.
- **[Truncate Custom Objects](https://help.salesforce.com/s/articleView?id=platform.dev_object_trunc.htm&release=264.0.0&type=5)**  
    Truncating custom objects allows you to delete all of the object’s records permanently, but preserve the empty object and its metadata.

#### See Also

- [Make Search Faster](https://help.salesforce.com/s/articleView?id=ai.search_index_considerations.htm&type=5&language=en_US)
- [Store Information That’s Unique to Your Organization](https://help.salesforce.com/s/articleView?id=platform.dev_object_def.htm&release=264.0.0&type=5 "Create custom objects to store information that’s unique to your organization. Choose whether your custom objects are searchable, support sharing, or include access to the Bulk API and Streaming API.")
- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&release=264.0.0&type=5 "Salesforce lets you personalize your object model with features like custom fields, page layouts, and validation rules. Depending on which experience of Salesforce you have enabled, these customizations are located in different areas of Setup.")