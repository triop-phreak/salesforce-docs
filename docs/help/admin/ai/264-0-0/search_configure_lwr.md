---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76832edba46559fbd7b74cc1e67c0892dae8c332d2f42f26d2517187d477b97b
title: Customize Search in Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_configure_lwr.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_configure_lwr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 148423e07a0e9cef32f117b18915a97d6df21950428c415c7639e4a919bdb595
description: Your partners, employees, and customers in Experience Cloud sites have different needs when searching for information. Sites also address specific use cases, including portals, help forums, and support communities. Create a search configuration with the needs of a site in mind. Choose which objects and fields are available to search, and filter out content they don’t need.
products:
  - Cross Cloud
release: "264"
---
# Customize Search in Experience Cloud Sites

Your partners, employees, and customers in Experience Cloud sites have different needs when searching for information. Sites also address specific use cases, including portals, help forums, and support communities. Create a search configuration with the needs of a site in mind. Choose which objects and fields are available to search, and filter out content they don’t need. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Einstein Search in Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11391e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11391e55 ">To customize an Experience Cloud site:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11391e55 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>
                <li>Be a member of the site AND an experience admin, publisher, or builder in that
                  site</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11391e55 ">To use Search Manager:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11391e55 ">Customize Application AND View Setup</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Search Manager, and then select **Query Configurations**.
2. Click **New**.
3. Enter a unique name.
4. Select **LWR Experience Sites**, and click **Continue**.
5. Select the objects to include in the search.
6. For each searchable object, select which fields to include in the search.
    
    If the field has a ![Locked icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/search_manager_locked.png) icon, it’s a locked standard field, and you can’t change its search state.
    
    Refine search further by filtering results with rules. See [Filter Search with Rules](https://help.salesforce.com/s/articleView?id=ai.search_manager_filter_rules.htm&release=264.0.0&type=5 "Filter out irrelevant results before your users see them by adding rules to a search configuration. Rules are hidden filters that define the scope of the search results to show. ").
7. Apply the search configuration to your LWR site with Experience Builder. You must already have an LWR site with a Search Results page.
    1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
    2. Next to the site that you want to apply the search configuration to, click **Builder**.
    3. Go to the Search page (1) and click the **Results Layout** component (2).
    4. In the Results Source field, select **CRM Object** from the dropdown.
    5. Select your search configuration from the Search Configuration (Beta) dropdown.
    6. Click **Publish**.

![Search Page in Experience Builder with the Results Layout component open](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/search_experience_builder.png)

#### See Also

- [Filter Search with Rules](https://help.salesforce.com/s/articleView?id=ai.search_manager_filter_rules.htm&release=264.0.0&type=5 "Filter out irrelevant results before your users see them by adding rules to a search configuration. Rules are hidden filters that define the scope of the search results to show. ")
- [Set Up CRM Object Search in LWR Sites](https://help.salesforce.com/s/articleView?language=en_US&id=sf.exp_cloud_build_lwr_crm_search.htm&type=5)