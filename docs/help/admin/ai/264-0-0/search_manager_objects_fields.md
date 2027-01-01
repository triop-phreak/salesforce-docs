---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4983289ae0dac888ac24e5f09b8b93193521ac461a2a4c8ddef8d8dc0746c861
title: Manage Searchable Objects and Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_manager_objects_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_manager_objects_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f1c7a38743879cbe7d1c8b0a16f2a033c8d0cf3937d7bc4898445ad23158d97
description: Optimize search results and make search more efficient by excluding objects and fields that aren’t important to your users. You can manage searchable objects for each profile in global search and for Experience Cloud configurations. You can manage searchable custom fields for all configurations.
products:
  - Cross Cloud
release: "264"
---
# Manage Searchable Objects and Fields

Optimize search results and make search more efficient by excluding objects and fields that aren’t important to your users. You can manage searchable objects for each profile in global search and for Experience Cloud configurations. You can manage searchable custom fields for all configurations. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Einstein Search in Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29307e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29307e34 ">To use Search Manager:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29307e34 ">Customize Application AND View Setup</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Search Manager, and then select **Query Configurations**.
2. Select the configuration that you want to edit.
    
    You need a configuration to manage searchability. See [Target a Search Configuration for a Channel](https://help.salesforce.com/s/articleView?id=ai.search_manager_target_channel.htm&release=264.0.0&type=5 "Create a configuration to target specific user needs in global search, users in Experience Cloud sites, or service agents in the Knowledge console. Select searchable objects and fields, and optimize search.").
3. Edit searchable objects. 
    - If you selected a global search configuration, in the Objects List, select an object and turn searchability on or off.
    - If you selected an Experience Cloud site configuration, see [Edit Searchable Objects in an Experience Cloud Site Configuration](https://help.salesforce.com/s/articleView?id=ai.search_manager_edit_lwr.htm&release=264.0.0&type=5 "Keep up with changing user needs by updating which objects are searchable in a configuration for LWR Experience sites.").
4. Edit searchable fields. 
    1. In the Objects list, select a searchable object. You can only edit searchable fields in searchable objects.
    2. Click the dropdown next to the field, and select **Include in Search** or **Exclude from Search**.
        
        If the field has a ![Locked icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/search_manager_locked.png)icon, it’s a locked standard field, and you can’t change its search state.
    3. Save your changes.

Your changes apply automatically.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note To enhance Einstein Search performance, searchability of custom objects that aren't searched for more than 120 days is disabled. To enable object and field searchability, contact your admin.

#### See Also

- [Optimize Search Results](https://help.salesforce.com/s/articleView?id=ai.search_manager_optimize.htm&release=264.0.0&type=5 "Ensure that users see relevant results. Manage searchable objects and fields, filter out irrelevant results with rules, and select which objects to always search. ")
- [Target a Search Configuration for a Channel](https://help.salesforce.com/s/articleView?id=ai.search_manager_target_channel.htm&release=264.0.0&type=5 "Create a configuration to target specific user needs in global search, users in Experience Cloud sites, or service agents in the Knowledge console. Select searchable objects and fields, and optimize search.")
- [Edit Searchable Objects in an Experience Cloud Site Configuration](https://help.salesforce.com/s/articleView?id=ai.search_manager_edit_lwr.htm&release=264.0.0&type=5 "Keep up with changing user needs by updating which objects are searchable in a configuration for LWR Experience sites.")