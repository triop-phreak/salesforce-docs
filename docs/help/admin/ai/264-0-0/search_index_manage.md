---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53ae942408be0c43742b004eac4d1f073882ad2c6c1939181b9a96989a8e2cf1
title: Manage the Search Index
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_index_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_index_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4348c1e1c04d90cc7182ad3fefc4fd6e7e13098488046bb990d11005e41bb6fe
description: View default searchable fields. You can add and remove fields in the search index. For example, if you never want to include certain custom fields in search, remove those fields. Removed fields don’t appear in search results and aren’t used to match results. You can’t remove standard fields.
products:
  - Cross Cloud
release: "264"
---
# Manage the Search Index

View default searchable fields. You can add and remove fields in the search index. For example, if you never want to include certain custom fields in search, remove those fields. Removed fields don’t appear in search results and aren’t used to match results. You can’t remove standard fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Einstein Search in Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42011e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42011e34 ">To use Search Manager:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42011e34 ">Customize Application AND View Setup</td>
          </tr>
        </tbody>
      </table>

If a field contains sensitive information and you couldn’t apply field-level security to it, remove the field from the index. Unprotected fields don’t have a ![Shield icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/shield_60.png) in the Field-Level Security column. You can add fields back later.

1. From Setup, in the Quick Find box, enter Search Manager, and then select **Index Management**.
2. In the Salesforce Objects list, select the object that has the fields that you want to add or remove.
3. From the dropdown next to the field, select **Remove from search index** or **Add to search index**.
4. Click **Confirm**.
5. Save your changes.

Your changes can take a few hours. You can modify a field after it’s updated. 

#### See Also

- [Search Index](https://help.salesforce.com/s/articleView?id=ai.search_index.htm&release=264.0.0&type=5 "The search index makes it quicker and more efficient for the search engine to retrieve relevant information for a user’s query. Without a search index, the search engine scans all content in every document or record in your organization each time a user performs a search, which is time-consuming and resource-intensive. Explore how the search index can improve your search engine.")
- [Field-Level Security for Custom Fields in Search](https://help.salesforce.com/s/articleView?id=ai.search_protect_fields.htm&release=264.0.0&type=5 "Field-level security specifies whether users in your Salesforce org can view and edit each field in an object. You can configure field-level security settings separately from Einstein Search. Users can search a protected field only if they have the appropriate field permissions. However, search can only protect up to 100 searchable custom fields per object with field-level security, even if you set field-level security for more than 100 custom fields. The search engine matches results based on information in unprotected fields. You can select which custom fields are protected.")
- [Explore the Search Index with Search Manager](https://help.salesforce.com/s/articleView?id=ai.search_explore_index.htm&release=264.0.0&type=5 "See default searchable objects and fields in your Salesforce org. As you add custom objects and fields to your Salesforce org, your index changes to reflect which objects and fields are searchable. Your index is the single source of truth for what’s searchable in your org. You can manage the search index and apply field-level security to custom fields.")