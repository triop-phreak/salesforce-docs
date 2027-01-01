---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e2d66a0b27c167b77c21425765fe5cea5ce447ecb59e4605659890dcec911e6
title: Enable the Object in Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_experience_enable_obj.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_experience_enable_obj.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f60d454e7ec406d8ed53e5f931c0f6a29617c6a9c419d0b801e90c4651e09251
description: Now that you’ve added the connection and set all the permissions, expose the results to the customers in your community. To display the results, add them to the Global Search Results component of Experience Builder.
products:
  - Cross Cloud
release: "264"
---
# Enable the Object in Experience Cloud Sites

Now that you’ve added the connection and set all the permissions, expose the results to the customers in your community. To display the results, add them to the Global Search Results component of Experience Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44148e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44148e74 ">To create and edit an external data source:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44148e74 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Open Experience Builder.
2. Select **Search** from the Pages menu. If the Global Search Results component isn’t already on the page, add it from the Components menu.
3. To open the options menu, select **Global Search Results**.
    
    ![Global Search Results in Experience Cloud Sites](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/comm_builder_global_search_results_component.png)
4. To create an item, click **Add**.
5. Click the new item (1) that was automatically added by default (often this is Accounts). Select your external source from the Object list (2), then click **Save** (3).
    
    ![Global Search Results Edit Tab Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/comm_builder_global_search_results_component2.png)

Your new source appears as a new Search Results tab on the Global Search Results page, which customers can filter to find information quickly.

![Search Results in Experience Cloud sites](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/comm_builder_global_search_results_page.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note Auto-complete isn’t supported in external objects.

With global search from your internal org, you can get uneven results when searching for a User record. Here’s why and what you can do about it. Each site has a unique network ID. When you create a Site user through Contact record | Create External User, the new User record is assigned to a site’s network ID.

Global search looks for records in the internal org, which has a different network ID than the site. A global search doesn't search inside sites. Since the User record is associated with a site network ID, global search doesn't return results for that record.

The workaround is to create User records in the internal org, and then associate the records to a site. You can associate an internal User record to a site by linking the internal record to a Contact record. After you forge the link, you can find the User record through global search. The User record's network ID is now associated with the internal org.