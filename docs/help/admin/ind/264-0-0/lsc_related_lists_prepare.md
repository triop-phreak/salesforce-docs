---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74c1926371f3e7641b4b7afa7fca335992924edb389cd3cb350f264befa1a286
title: Get Your Org Ready for Life Sciences Related Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_related_lists_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_related_lists_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51f0f72c52f634dad51c6b01a571efaf97a5b2087305a8778406799486e7274c
description: Before you create a Life Sciences Customer Engagement related list, complete these steps.
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Life Sciences Related Lists

Before you create a Life Sciences Customer Engagement related list, complete these steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d255467e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d255467e66 ">To configure the Life Sciences Customer Engagement related list:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d255467e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d255467e66 ">To create field sets and custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d255467e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. If needed, create a relationship between the parent and child object.
    1. [Create a lookup field](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&language=en_US) from the child object to the parent object.
    2. Add the field to the [child object’s page layout](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&language=en_US).
2. To define the columns for the related list, [create a field set](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&language=en_US).
    
    Add up to 10 fields, and arrange them in the order that you want the columns to appear in.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Add only fields that exist directly on the child object. The Related List — Life Sciences component doesn't support parent (cross-object relationship) fields in a field set. If the field set includes parent record fields, the component skips them and they don't appear in the related list.
3. To grant users access to the related list child object and any fields used to filter the records in the list, [update permission sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_objects_and_fields.htm&language=en_US).
    
    These permissions make sure that users can create, read, edit, or delete records in the related list.
4. To further control when users can create, edit, and delete related records based on their role and the parent object record’s status, [create a Life Sciences Customer Engagement workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_manage.htm&release=264.0.0&type=5 "To streamline your business processes, create tailored Life Sciences Customer Engagement workflows.") for the parent object.
5. If needed, [create custom Lightning web components](https://developer.salesforce.com/docs/platform/lwc/guide) for the New, Edit, and Delete actions, or other actions that you want to include in the related list.
    
    You can also create a custom component for the View All link on related lists on iOS.
6. Set up the configurations for the related list to work in the Life Sciences Cloud mobile app.
    1. [Set up object metadata cache configurations](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.") for the related list objects.
    2. [Generate a metadata cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.") to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access.