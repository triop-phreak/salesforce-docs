---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f9882bcd63fbe3b0e11f68174fe3878d1da04b04f03db0e0d53e71cf4d81fde
title: Configure Search Settings to Optimize Your Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_ek_search_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_ek_search_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc1774cd70292058887e3305b2b7f63d14236d82405a19d1ed125c18d26ef91f
description: To improve search results, make your Harmonized Data Model Objects (HDMOs) and Harmonized Unstructured Data Model Objects (HUDMOs) searchable. Then, customize the search query settings to define which fields and content from your data sources are relevant to your knowledge base and search results.
products:
  - Service Cloud
release: "264"
---
# Configure Search Settings to Optimize Your Search Results

To improve search results, make your Harmonized Data Model Objects (HDMOs) and Harmonized Unstructured Data Model Objects (HUDMOs) searchable. Then, customize the search query settings to define which fields and content from your data sources are relevant to your knowledge base and search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173204e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173204e60 ">To set up search capabilities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173204e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Add the Enterprise Knowledge Component to Your Lightning Record Page](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_component.htm&type=5&language=en_US)

## Step 1: Make your harmonized DMOs and UDMOs searchable and add fields from the search index to show in the search results.

1. From Setup, in the Quick Find box, find and select **Query Configurations**.
2. Select **Configure Search Metadata**.
3. In the Objects section, in the Quick Find box, find and select your harmonized DMO and UDMO object.
4. Turn on the **Searchable** toggle.
5. In the Search Index Fields tab, select the fields, such as Title, Summary, Content Type, and Last Modified Date for display and filtering.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note For unstructured content, your selections do not affect the search behavior because the entire content of the file will always be searchable.
6. In the Search Result Fields tab, select the fields that you want to appear in the search results.
7. To customize how your search results appear, click **Customize** in the Customizable Layout for Keywords section.
    1. In the Search Builder Layout, select the object, click **Add** to add additional fields to the search layout and save the changes.
8. Save your changes.

After you save this configuration, the system starts creating a search index and the related chunks for the harmonized DMO and UDMO in Data 360. This process may take some time. After it's complete, your DMO and UDMO object becomes searchable and ready for use in the query configuration. You can edit this configuration anytime, which will automatically recreate the search index.

## Step 2: Set Up Custom Search Query Configuration

1. From Setup, in the Quick Find box, enter Search Manager, and then select **Query Configurations**.
2. Select **Manage Custom Configurations**.
3. On the Manage Custom Configurations page, click **New**.
4. On the New Search Query Configuration page, enter a name, select **Lightning Knowledge Component** search channel, and then click **Save and Continue**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note Custom Experiences search channel is no longer supported. We recommend updating your existing Custom Experience configuration to use the Lightning Knowledge Component search channel.
5. From the Available Objects column, select Knowledge and HDMOs and HUDMOs that you want to make searchable and click the right arrow to move them to the Selected Objects pane. To get optimal search results in the Enterprise Knowledge component, select knowledge related objects only. Selecting other objects may lead to incomplete or irrelevant search results.
6. Save your changes.

You can use this search query configuration in the Enterprise Knowledge component on the Lightning Record page for optimal search results.