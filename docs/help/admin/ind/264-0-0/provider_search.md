---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 477a4ce90a31d5937b22705058092bc93bc5ea2b61281364dbbd6b5c672020f7
title: Find a Care Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/provider_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.provider_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 950835ff8867ea8ce3becb5d8128e9778a560860037e93c05e50668073df0314
description: Find the right physician or facility for a patient. You can search from an account record or from the Health Cloud console.
products:
  - Health
release: "264"
---
# Find a Care Provider

Find the right physician or facility for a patient. You can search from an account record or from the Health Cloud console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d192186e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d192186e66 ">To search for providers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d192186e66 ">Health Cloud Provider Search or Health Cloud Provider Relationship Management
              permission set</td>

          </tr>
        </tbody>
      </table>

Your Salesforce admin customizes the Provider Search experience to suit your business requirements, so your search experience can vary.

1. Search for a provider by specifying a value in at least one search criteria field, for example in the Provider Name, Facility Name, or Specialty field.
    
    When you select one or more items in a search criteria dropdown list, the search results include providers who meet any of those items, not all of them. For example, if you select Pediatrics and Geriatrics in the Specialty list, search results include pediatricians, geriatric specialists, and providers who offer both specialties.
2. If your Salesforce admin configured Provider Search with grouping, aggregation, and filters, narrow in on search results and then take action.
    
    The actions available depend on your Provider Search configuration.
    
    1. Specify grouping and aggregation values or filter field values. All filters are optional.
        
        If you select search result records and then apply new search criteria, filters, or sorting options, selected records in a list view are cleared.
        
        ![Filters panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_criteria_based_search_filter_panel.png)
    2. Sort search results by up to three fields. To sort search results by distance, you must enter a relative location.
        
        ![Sort By options in search results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_criteria_based_search_sort.png)
    3. To show a map of search results, click **Show Map**. To show essential details about a provider at a location, click a map marker. To switch back to a filter view, click **Hide Map**.
    4. To share search results, select the providers and then click **Copy Records**.
        
        ![Search results with Copy Records and Create Referral actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_criteria_based_search_map_actions.png)
    5. To save search results, select the providers and then click **Create Report**. You can find the PDF report in Files and in the Notes & Attachments related list of the associated account or case record.
    6. To create a referral request, select the providers and then click **Create Referral**.
3. If your Salesforce admin configured Provider Search with search criteria fields, review the search results and then take action.
    1. If your search criteria includes distance criteria, provide the patient's address to see the distance from their address to each provider's location.
        
        The distance is calculated as a straight line, but is modified using mapping data to show the driving distance. The search results display in order of driving distance rather than straight-line distance. As a result, a provider can appear sorted as further away, even if their straight-line distance is closer.
        
        Use the **Search Within** field to find providers within a specified distance from the patient’s address.
        
        If your Salesforce admin configured Provider Search with maps, when you click a provider in your search results, the map that appears alongside your search results highlights the provider location. Zoom in for more detail.
        
        ![Search criteria fields and search result with map](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_provider_search.png)
    2. To share provider search results, select the providers and then click the **Copy Selected Records** action. To copy a single record, click ![Copy button icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/bi_dashboards_copy_icon.png).
    3. To generate a report of provider search results, select up to 50 records and then click the **Generate Report** action. You can find the PDF report in Files. On the account or case record page, find the generated report in the Notes & Attachments related list of the associated account or case record. Download the report or share it as needed.
        
        If you run your search from a patient’s account record page, your results also indicate if the provider is in that patient’s insurance network.