---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc3a62b8698ad5312e0f6dee678de381563614ff96ddc3a4e912d1a594b4579e
title: Set Up the Custom Activity Container Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_configure_custom_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_configure_custom_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc493f9f331765c55339cee2cc6d9e4b4519e996935b60987e0da3f1bbcd2d56
description: Create a container object to link custom activity records to their associated accounts and display them in the Activity Timeline. Use the Entity Type picklist field to define and represent the specific custom activity types you want to display for your users.
products:
  - Life Sciences
release: "264"
---
# Set Up the Custom Activity Container Object

Create a container object to link custom activity records to their associated accounts and display them in the Activity Timeline. Use the Entity Type picklist field to define and represent the specific custom activity types you want to display for your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d219456e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d219456e68 ">To configure custom activity container object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219456e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You must create only one custom object to represent the container for all individual custom activities.

Considerations for creating custom activity container object:

- Custom activity container fields don’t require strict data types.
- Activity Timeline renders data based on values provided in the Event Data field.
- You can use various field types (such as Text, Formula, or Lookup) as long as their values can be generated and included in the Event Data JSON structure.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The field configurations outlined in this procedure serve as recommendations. Adapt them according to your organization's data model and specific use cases.

1. [Create a custom Salesforce object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_parent.htm&type=5&language=en_US).
2. From the object management settings of the custom object, select **Fields & Relationships**, and then click **New**.
3. Create custom fields to represent data in the container topics. First, create a lookup to the Account object.
    1. For Data Type, select **Lookup Relationship**, and click **Next**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note You can use a master-detail relationship instead of a lookup relationship, depending on how you want to control access to container records. Master-detail inherits sharing from the account, while lookup allows you to define sharing independently using sharing rules or Apex.
    2. For Related To, select **Account**, and click **Next**.
    3. For Field Label, enter Account.
        
        This action automatically adds Account as the field name. After you save the field, confirm that the final field name is Account\_\_c.
    4. (Optional) For Description, enter Represents the account that's related to the activity..
    5. Select **Required** and select **Delete this record also**.
    6. Select the profiles that can access the custom field, and then click **New**.
    7. Click **Save & New**.
4. Create text field for Entity ID.
    1. For Data Type, select **Text**, and then click **Next**.
    2. For Field Label, enter Entity ID.
        
        This action automatically adds Entity\_Id as the field name. After you save the field, confirm that the final field name is Entity\_Id\_\_c.
    3. (Optional) For Description, enter Represents the ID of the record to track on the timeline..
    4. For Length, enter 255.
    5. Select **External ID**.
    6. Select the profiles that can access the custom field.
    7. Click **Next**, and then click **Save & New**.
5. Create a picklist type field for Entity Type and add the names of the objects that you want to show on the timeline as the picklist values.
    1. For Data Type, select **Picklist**, and then click **Next**.
    2. For Field Label, enter Entity Type.
        
        This action automatically adds Entity\_Type as the field name. After you save the field, confirm that the final field name is Entity\_Type\_\_c.
    3. (Optional) For Description, enter Represents the list of standard or custom objects to track..
    4. Select **Enter values, with each value separated by a new line**, and enter picklist values of your choice.
    5. Make sure the API names of the picklist values match the API names of the custom activity objects.
    6. Select the profiles that can access the custom field.
    7. Click **Next**, and then click **Save & New**.
6. Create text field for Entity Subtype.
    1. For Data Type, select **Text**, and then click **Next**.
    2. For Field Label, enter Entity Subtype.
        
        This action automatically adds Entity\_Subtype as the field name. After you save the field, confirm that the final field name is Entity\_Subtype\_\_c.
    3. (Optional) For Description, enter Represents additional grouping of an object by criteria, such as object type or record type name..
    4. For Length, enter 255.
    5. Select **External ID**.
    6. Select the profiles that can access the custom field.
    7. Click **Next**, and then click **Save & New**.
7. Create text field for Event Data.
    1. For Data Type, select **Text (Long Area)**, and then click **Next**.
    2. For Field Label, enter Entity Data.
        
        This action automatically adds Event\_Data as the field name. After you save the field, confirm that the final field name is Event\_Data\_\_c.
    3. (Optional) For Description, enter Represents data related to the event in JSON format..
    4. For Length, enter 131,072.
    5. For Visible Lines, enter 10, and then click **Next**.
    6. Select the profiles that can access the custom field.
    7. Click **Next**, and then click **Save & New**.
8. Create a Date/Time field for Event Date Time.
    1. For Data Type, select **Date/Time**, and then click **Next**.
    2. For Field Label, enter Event Date Time.
        
        This action automatically adds Event\_Date\_Time as the field name. After you save the field, confirm that the final field name is Event\_Date\_Time\_\_c.
    3. (Optional) For Description, enter Represents the date and time of the event's occurrence..
    4. Select **Required**, and click **Next**.
    5. Select the profiles that can access the custom field.
    6. Click **Next**, and then click **Save & New**.
9. Create a text field for Event Title.
    1. For Data Type, select **Text**, and click **Next**.
    2. For Field Label, enter Event Title.
        
        This action automatically adds Entity\_Title as the field name. After you save the field, confirm that the final field name is Entity\_Title\_\_c.
    3. (Optional) For Description, enter Represents the title of the event..
    4. For Length, enter 255.
    5. Select **External ID**, and click **Next**.
    6. Select the profiles that can access the custom field.
    7. Click **Next**, and then click **Save & New**.
10. Create a checkbox type field to give users an option to hide records from the activity history.
    1. For Data Type, select **Checkbox**, and click **Next**.
    2. For Field Label, enter Hide From Activity History.
        
        This action automatically adds Hide\_From\_Activity\_History as the field name. After you save the field, confirm that the final field name is Hide\_From\_Activity\_History\_\_c.
    3. (Optional) For Description, enter Determines whether a record must be excluded from the account's activity history..
    4. For Default Value, select Unchecked, and then click **Next**.
    5. Select the profiles that can access the custom field.
    6. Click **Next**, and then click **Save**.
11. Create a text field for Title.
    1. For Data Type, select **Text**, and click **Next**.
    2. For Field Label, enter Title.
        
        This action automatically adds Title as the field name. After you save the field, confirm that the final field name is Title\_\_c.
    3. (Optional) For Description, enter Represents the title of the event..
    4. For Length, enter 255.
    5. Select **External ID**, and click **Next**.
    6. Select the profiles that can access the custom field.
    7. Click **Next**, and then click **Save & New**.
12. Create a text field for Subtitle.
    1. For Data Type, select **Text**, and click **Next**.
    2. For Field Label, enter Subtitle.
        
        This action automatically adds Subtitle as the field name. After you save the field, confirm that the final field name is Subtitle\_\_c.
    3. (Optional) For Description, enter Represents the subtitle of the event..
    4. For Length, enter 255.
    5. Select **External ID**, and click **Next**.
    6. Select the profiles that can access the custom field.
    7. Click **Next**, and then click **Save & New**.

- To make the container object available from the App Launcher, [create a custom object tab](https://help.salesforce.com/s/articleView?id=platform.creating_custom_object_tabs.htm&language=en_US).
- To save time and ensure data consistency, use Apex automation to generate container records automatically when custom activity records are created. This automation creates a corresponding container record for each activity, allowing it to appear in the Activity Timeline.