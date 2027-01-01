---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 848e5a5c2cbe0fe3e7d84e6aea749e1d5d037d044a30e3be564675d3910fb6a0
title: View Clean Room Query Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_view_clean_room_query_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_view_clean_room_query_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 583a14288954fb326ce097a299e534af776bc497e3e38888fcb4883edff5b442
description: Check the latest output for a clean room query whenever a manual or scheduled run completes.
products:
  - Data 360
release: "264"
---
# View Clean Room Query Results

Check the latest output for a clean room query whenever a manual or scheduled run completes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise Editions</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d182946e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182946e56 ">To view clean room query results:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182946e56 ">Data Cloud Architect OR Data Cloud Activation Manager OR Data Cloud Activation Specialist</td>

          </tr>
        </tbody>
      </table>

1. In Data 360, go to the **Clean Rooms** tab.
2. Under **Collaborations**, open the collaboration to view results for.
3. Click the **Collaboration Results** tab. If the collaboration supports multiple queries, the results of each query are under separate tabs.
4. Select a query tab to view the results of that query.
5. Select a result from the query history to review its output. To find a result, use the search bar or filter options.
    
    If a query uses parameters, the parameter values for each query result are also shown.

Run details for every query, including status and timing, write to the Clean\_Room\_Audit\_Log DMO. A successful query run writes its output to a data model object (DMO) that you explore in Data Explorer.

- For the Salesforce-provided segment overlap use case, results write to the Clean\_Room\_Overlap\_Output DMO.
- For the Salesforce-provided activation use case, results write to the provider's Amazon S3 bucket.
- For custom collaboration templates, the template defines the results storage location.

For the Salesforce-provided segment overlap use case, Data 360 generates an overlap-percentage report and stores it in the Results section. Open the report, or work with the output DMO directly.

For a custom template, Data 360 generates the report automatically only when you keep the template's default query. If you run a different query, build the report yourself from the output DMO. See [Create a Standard Report on Data 360 Objects](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_create_standard_reports.htm&type=5&language=en_US).