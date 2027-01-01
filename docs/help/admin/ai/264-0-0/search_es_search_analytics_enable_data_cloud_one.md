---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ab88880db00cfc0fb3416e2d8e838b0dab59e2fa50f476ceb055014964d663b
title: Enable Search Analytics for Data Cloud One Companion Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_es_search_analytics_enable_data_cloud_one.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_es_search_analytics_enable_data_cloud_one.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 398b99e841e31db8005736a009d0cae368d6f45246ad230596efb7d3cabc9370
description: Share Search Analytics data from a Data Cloud home org with Data Cloud One users in connected companion orgs.
products:
  - Cross Cloud
release: "264"
---
# Enable Search Analytics for Data Cloud One Companion Orgs

Share Search Analytics data from a Data Cloud home org with Data Cloud One users in connected companion orgs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data Cloud. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data Cloud edition availability.</a> Search Analytics isn't available in Government Cloud.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d29870e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29870e63 ">To enable Search Analytics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29870e63 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29870e63 ">To access Data Cloud Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29870e63 ">System Administrator </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29870e63 ">To add filters to data lake objects: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29870e63 ">Data Cloud for Marketing Data Aware Specialist</td>

          </tr>
        </tbody>
      </table>

To share Search Analytics data with Data Cloud One companion orgs, first [set up a Data Cloud One companion connection](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_setup.htm&type=5&language=en_US).

Complete these steps in the Data Cloud home org.

1. Enable Search Analytics and choose whether to include user data.
    
    See [Enable Search Analytics](https://help.salesforce.com/s/articleView?id=ai.search_es_enable_search_analytics.htm&release=264.0.0&type=5 "To use Search Analytics, you need a Data Cloud license and Data Cloud credits. To include user data in Search Analytics, you must first enable search analytics.").
2. To share Search Analytics data with the companion org, create a data space.
    
    See [Create a Data Space](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_create.htm&language=en_US).
3. Add the Search Analytics data lake objects (DLOs) to the data space that you created.
    - Search Interactions DLO
    - Search Queries DLO
    - Search Results DLO
4. Add a filter to each DLO so that the data space includes only Search Analytics data for the companion org.
    
    See [Add Filters to a Data Lake Object](https://help.salesforce.com/s/articleView?id=data.c360_a_add_filters_to_a_data_object.htm&language=en_US). In this example filter, select the appropriate DLO and replace the org ID value with the companion org ID.
    
    `Search Analytics DLO > Organization ID EQUALS 12345`
5. Create a data model object (DMO) for each Search Analytics DLO.
    
    See [Create a Custom Data Model Object](https://help.salesforce.com/s/articleView?id=data.c360_a_create_custom_data_model_object.htm&language=en_US). Make sure that you select the data space that you created to share data with the companion org.

After you complete these steps in the Data Cloud home org, [enable the same Search Analytics settings](https://help.salesforce.com/s/articleView?id=ai.search_es_enable_search_analytics.htm&release=264.0.0&type=5 "To use Search Analytics, you need a Data Cloud license and Data Cloud credits. To include user data in Search Analytics, you must first enable search analytics.") in the Data Cloud One companion org.

Users in the connected org can then use Data Explorer to select the data space and Search Analytics DMOs that you created in the home org. The Search Analytics dashboards and calculated insights (CIs) aren’t available in companion orgs, but users can create dashboards using the Search Analytics DMOs.

#### See Also

- [Billing Considerations for Search Analytics](https://help.salesforce.com/s/articleView?id=ai.search_es_search_analytics_billing.htm&release=264.0.0&type=5 "Search Analytics gives you visibility into search performance through dashboards that show usage and behavior metrics. Search Analytics runs on Data 360 calculated insights, queries, and data prep, which impacts credit consumption in these usage types rather than incurring a flat fee.")
- [Data Cloud One Companion Connections](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connections.htm&language=en_US)