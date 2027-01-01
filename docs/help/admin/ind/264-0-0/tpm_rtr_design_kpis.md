---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 726e91fd9e00050359e033a952cebf0c532bb89b4232d559245efa806bd82c92
title: Design KPIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_design_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_design_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c55a11464754afc86dda71a0208db2503aeb25d5b4bb7a004224143c330cf060
description: With appropriate KPI design, you can view real-time updates in real-time report without any KPI mappings or interfaces involved.
products:
  - Consumer Goods
release: "264"
---
# Design KPIs

With appropriate KPI design, you can view real-time updates in real-time report without any KPI mappings or interfaces involved.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70062e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70062e38 ">To design KPIs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70062e38 ">CGCloud Real-Time Reporting Admin</td>

          </tr>
        </tbody>
      </table>

1. Create a KPI set with Usage set to Reporting.
2. Create reporting-relevant KPI definitions with the appropriate value type.
    
    In a report, the KPI columns are formatted based on the value type of the KPI definition. For example. certain KPI values are displayed with a currency or percentage symbol. So, ensure that you maintain the correct value type of your KPI.
3. To use a KPI definition in a RTR, add the KPI definition to the Reporting and KPI set.

#### See Also

- [Measure Your Business’ Performance with KPIs](https://help.salesforce.com/s/articleView?id=ind.concept_kpi_configurations.htm&release=264.0.0&type=5 "Key Performance Indicators (KPIs) measure promotion and account plan performance using monetary, volume, and percentage values. Configure KPI definitions, sets, and subsets to control how KPIs are calculated, grouped, and displayed to key account managers.")