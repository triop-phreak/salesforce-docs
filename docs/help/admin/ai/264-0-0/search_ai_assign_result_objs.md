---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1d230811b5726839eba3de3e2b93143a349210f1f6c18da0e3894cf0775be61
title: Select Which Objects to Always Search in Global Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_ai_assign_result_objs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_ai_assign_result_objs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d69caa76d864271162d8554bb1cad4bc928445b5e46c8d7922dbafd5128e6b52
description: For new and inactive users, Einstein sometimes doesn’t have enough data to accurately determine which objects to search. For these users, search results can exclude important objects. Select objects to always search for a user profile to ensure that important objects are always included. You need a global search configuration to define objects to always search.
products:
  - Cross Cloud
release: "264"
---
# Select Which Objects to Always Search in Global Search

For new and inactive users, Einstein sometimes doesn’t have enough data to accurately determine which objects to search. For these users, search results can exclude important objects. Select objects to always search for a user profile to ensure that important objects are always included. You need a global search configuration to define objects to always search.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Einstein Search in Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26712e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26712e34 ">To use Search Manager:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26712e34 ">Customize Application AND View Setup</td>
          </tr>
        </tbody>
      </table>

Try this feature and give us your [feedback](https://docs.google.com/forms/d/e/1FAIpQLSdkoN0Plb2p8DmNu7u-T0m3hvUeNSxy4Db8nb-KkIgeEDH21g/viewform).

Search results are a combination of:

- Objects that Einstein Search considers relevant based on the number of user search interactions and clicks during the past 90 days.
- Objects that you select in a Search Manager configuration as objects to always search.

Assign objects to each user profile or accept the default search profile.

1. From Setup, in the Quick Find box, enter Search Manager, and then select **Query Configurations**.
2. Click the global search configuration for the user profile.
    
    If you don’t have a global search configuration, see [Customize Global Search for Your Users](https://help.salesforce.com/s/articleView?id=ai.search_manager_configure.htm&release=264.0.0&type=5 "Optimize global search for each user profile’s needs and help them find relevant results quickly. For example, your sales agents search for customer contacts and opportunities, while marketing agents primarily search for campaigns and leads. Customize search differently for these two user profiles.").
3. Under Always Search, click ![Add icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/add_60.png).
4. Move up to five objects to the Selected Objects list.
    
    For example, if marketing users always search for leads, select the Lead object.
5. Save your changes.

Your changes apply immediately.

- **[Considerations for Objects to Always Search](https://help.salesforce.com/s/articleView?id=ai.search_profile_considerations.htm&release=264.0.0&type=5)**  
    Keep some considerations in mind when defining objects to always search for a user profile in global search.

#### See Also

- [Customize Global Search for Your Users](https://help.salesforce.com/s/articleView?id=ai.search_manager_configure.htm&release=264.0.0&type=5 "Optimize global search for each user profile’s needs and help them find relevant results quickly. For example, your sales agents search for customer contacts and opportunities, while marketing agents primarily search for campaigns and leads. Customize search differently for these two user profiles.")