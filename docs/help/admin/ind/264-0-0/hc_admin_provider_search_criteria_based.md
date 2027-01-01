---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f2c7af1ee4b60da899f87c8d8c20636900eba31f46f48ffcc885b771f41040a
title: Configure Provider Search with Criteria-Based Search and Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_search_criteria_based.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_search_criteria_based.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d6019a7a6ea3996fcbcd1a77b7c3cb4f0a3ca68be091fbeb9bfea015f7c945d
description: By using Provider Search with Criteria-Based Search and Filter, you can configure custom search criteria, search result filters, and the search result display. You can also customize search result actions. Users can search across a richer set of data and then copy records, create a report, and initiate a referral flow directly from search results.
products:
  - Health
release: "264"
---
# Configure Provider Search with Criteria-Based Search and Filter

By using Provider Search with Criteria-Based Search and Filter, you can configure custom search criteria, search result filters, and the search result display. You can also customize search result actions. Users can search across a richer set of data and then copy records, create a report, and initiate a referral flow directly from search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79674e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79674e66 ">To use Provider Search with Criteria-Based Search and Filter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79674e66 ">
              <p>Criteria-Based Search and Filter permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Provider Relationship Management or Health Cloud Provider Search permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Before you configure Provider Search with Criteria-Based Search and Filter, compare provider search capabilities and decide which features best meet your requirements. See [Compare Provider Search Features](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_legacy.htm&release=264.0.0&type=5 "Understand the capabilities of Provider Search and Provider Search with Criteria-Based Search and Filter and decide which features best meet your requirements.").

1. If you haven't already done so, enable Criteria-Based Search and Filter. In Setup, turn on **Criteria-Based Search and Filter** and **Data Pipelines**.
2. Create a search criteria configuration. See [Configure the Search Criteria for a Searchable Object](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_criteria.htm&type=5&language=en_US).
    
    If you select the card view, we recommend you use the HealthCloudPSProviderCardContainer OmniStudio FlexCard. To select or configure an OmniStudio FlexCard for the card view, users need the OmniStudio Admin permission set. Provider search results displayed as cards show fields specific to either practitioners or facilities. For example, cards for practitioners show fields related to education levels, training, medical licenses, board certifications, and hospital affiliations.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note The HealthCloudPSProviderCardContainer OmniStudio FlexCard doesn’t currently support translated values for age groups and operating hours. To work around this limitation, create a custom OmniStudio FlexCard.
    
    When you select actions for the search results, you can choose these prebuilt actions. On Experience Cloud sites, the Copy Records action is available to authenticated and guest users. The Create Report and Create Referral actions aren’t available on Experience Cloud sites. For details about configuring the Copy Records and Create Report actions, see [Set Up the Copy Records and Create Report Search Actions](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_actions_copy_report.htm&type=5&language=en_US). <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th class="slds-cell-wrap" scope="col" id="d79674e148">Action</th>
              <th class="slds-cell-wrap" scope="col" id="d79674e150">Description</th>
            </tr></thead>
            <tbody><tr class="">
              <td class="slds-cell-wrap" data-label="Action" headers="d79674e148">Copy Records</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d79674e150">
                <p>Copies data from selected search results.</p>
                <p>To use the Copy Records search action, configure a new search action to use the Copy
                  Records Lightning web component.</p>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Action" headers="d79674e148">Create Report</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d79674e150">
                <p>Creates a report using data from selected search results.</p>
                <p>To use the Create Report search action, customize the Create Report flow to use a report
                  template that meets your business needs. Then configure the Create Report search action to
                  use your custom flow.</p>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Action" headers="d79674e148">Create Referral </td>
              <td class="slds-cell-wrap" data-label="Description" headers="d79674e150">Creates referral requests using data from selected search results</td>
            </tr>
          </tbody></table>
3. Create a searchable object configuration. See [Configure a Searchable Object](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_object.htm&type=5&language=en_US).
    
    For Searchable Object, we recommend you use CareProviderSearchableField. If you create a custom searchable object for Provider Search, you must also create a custom Data Processing Engine definition.
4. Set up search actions. See [Set Up Search Actions in Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_actions.htm&type=5&language=en_US).
5. To give internal users access to search features, add the Criteria-Based Search and Filter component to a standard or custom Lightning page. For example, add it to the account record page and the home page of apps used by care coordinators. See [Add the Criteria-Based Search and Filter Component to a Page](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_component.htm&type=5&language=en_US).
6. To give authenticated and guest users access to search features, add the Criteria-Based Search and Filter component to an Experience Cloud site. Select search configurations to display on the page and change or adjust the theme. See [Add the Criteria-Based Search and Filter Component to an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_experience_cloud.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help_: Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter.htm&type=5&language=en_US)