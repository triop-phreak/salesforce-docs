---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 866729d27297b09e9eeb087b1ce0dce8bd62b51b560783cd23933aa37bd48cde
title: Get Your Org Ready for Presentations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_get_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_get_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13090a8bf555bf12407f490a9fe0a2a01c1c3ff80f7979079b5e73c8e1065ad8
description: Before you get started with Intelligent Content, complete a few tasks to prepare your org for presentations.
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Presentations

Before you get started with Intelligent Content, complete a few tasks to prepare your org for presentations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d210891e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210891e64 ">To set up Life Sciences Customer Engagement data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210891e64 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210891e64 ">To work with field sets and topics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210891e64 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you upload presentations, make sure that your org has enough [Salesforce Files storage](https://help.salesforce.com/s/articleView?id=experience.collab_salesforce_files_parent.htm&language=en_US) available to store presentation files.

## Grant Access to Presentations

Make sure that the right users can access or upload presentations.

1. Enable your users to access presentations and work with Intelligent Content features.
    
    Make sure that these [object permissions](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&language=en_US) are enabled on the right permission sets or profiles.
    
     
    | Object | Permissions |
    | --- | --- |
    | Presentation Click Stream Entries | Read, Create, Edit, Delete |
    | Presentation Forums | Read, Create, Edit, Delete |
    | Presentation Linked Pages | Read, Create, Edit, Delete |
    | Presentation Page Products | Read |
    | Presentation Pages | Read |
    | Presentation Party Accesses | Read, Create, Edit, Delete |
    | Presentations | Read |
2. Enable admins to upload presentations by using the [content management REST API](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/life_sciences_content_management_intro.htm).
    
    Make sure that admin users have the System Administrator profile or a profile that's cloned from it. Or, [enable field level security](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&language=en_US) for the correct profiles on all fields on these objects.
    
    - LifeSciMarketableProduct
    - Presentation
    - PresentationPage
    - PresentationLinkedPage
    - PresentationPageProduct
    - ProductGuidance
3. Because record sharing is based on territory assignments, make sure that your Salesforce org uses the default sharing settings.
    1. In the [sharing settings](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&language=en_US) for the Presentation and Presentation Page objects, verify that default internal access is set to **Private**.
    2. On each user profile, verify that the **View All Records** permission is turned off for the Presentation object.

## Set Up Presentation Objects

Extend presentation functionality by configuring presentation objects.

1. To report on more presentation fields, [add fields to these field sets](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&language=en_US).
    
     
    | Object | Field Set |
    | --- | --- |
    | Presentation | Presentation Reporting |
    | Presentation Page | Presentation Page Reporting |
2. To enable users to sort and filter presentations and pages by theme in the content library, [configure topics](https://help.salesforce.com/s/articleView?id=experience.collab_topics_records_admin_LEX.htm&language=en_US) for these objects.
    
    - Presentation
    - Presentation Page

## Enable Custom Presentations

Enable users to create custom presentations from the content library.

1. [Enable these additional object permissions](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&language=en_US) on the right permission sets or profiles.
    
     
    | Object | Permissions |
    | --- | --- |
    | Presentation Linked Pages | Create, Edit |
    | Presentations | Create, Edit |
    | Topic Assignments | Create |
2. From the Intelligent Content tile in the Admin Console, open the Presentation Settings page. Turn on **Create custom presentations** for the same permission sets or profiles.