---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 7326860ae4c74a3a986b7264234beb92a97f48468ca9d329397a661d7ba8fe54
title: ConnectApi.BusObjInsightsOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_bus_obj_insights_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_bus_obj_insights_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c340e2c1cc054eda7840a1af23f40b73b8b645abf83a5a72ec973b717ada966
description: Insights related to a business objective, or goal.
---
# ConnectApi.BusObjInsightsOutputRepresentation

Insights related to a business objective, or goal.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d825419e47">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d825419e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d825419e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d825419e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d825419e47" data-title="Property Name"><samp class="codeph apex_code">currencyIsoCode</samp></td>

              <td class="entry" headers="d825419e50" data-title="Type">String</td>

              <td class="entry" headers="d825419e53" data-title="Description"><span class="ph" id="currencyIsoCode"><a name="currencyIsoCode"><!-- --></a>The three-letter ISO currency code associated with the KPI values. For example, 'USD' for US dollars or 'EUR' for euros.</span></td>

              <td class="entry" headers="d825419e56" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d825419e47" data-title="Property Name"><samp class="codeph apex_code">current</samp></td>

              <td class="entry" headers="d825419e50" data-title="Type">Double</td>

              <td class="entry" headers="d825419e53" data-title="Description"><span class="ph" id="current"><a name="current"><!-- --></a>The current value of the KPI metric. This represents the most recent measurement or calculation of the business objective's key performance indicator.</span></td>

              <td class="entry" headers="d825419e56" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d825419e47" data-title="Property Name"><samp class="codeph apex_code">insights</samp></td>

              <td class="entry" headers="d825419e50" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_insights_output.htm" title="Insight details for a business objective, or goal."><samp class="codeph apex_code">ConnectApi.​InsightsOutput​Representation</samp></a>&gt;
              </td>

              <td class="entry" headers="d825419e53" data-title="Description"><span class="ph" id="insights"><a name="insights"><!-- --></a>A collection of insights related to the
                  business objective.</span></td>

              <td class="entry" headers="d825419e56" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d825419e47" data-title="Property Name"><samp class="codeph apex_code">kpiDashboardUrl</samp></td>

              <td class="entry" headers="d825419e50" data-title="Type">String</td>

              <td class="entry" headers="d825419e53" data-title="Description"><span class="ph" id="kpiDashboardUrl"><a name="kpiDashboardUrl"><!-- --></a>The URL to the dashboard where the KPI
                  details and visualizations can be viewed.</span></td>

              <td class="entry" headers="d825419e56" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d825419e47" data-title="Property Name"><samp class="codeph apex_code">kpiSummaryText</samp></td>

              <td class="entry" headers="d825419e50" data-title="Type">String</td>

              <td class="entry" headers="d825419e53" data-title="Description"><span class="ph" id="kpiSummaryText"><a name="kpiSummaryText"><!-- --></a>A human-readable summary of the KPI's
                  performance, including the change from the previous
                  value.</span></td>

              <td class="entry" headers="d825419e56" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d825419e47" data-title="Property Name"><samp class="codeph apex_code">last</samp></td>

              <td class="entry" headers="d825419e50" data-title="Type">Double</td>

              <td class="entry" headers="d825419e53" data-title="Description"><span class="ph" id="last"><a name="last"><!-- --></a>The previous value of the KPI metric, used for comparison with the current value to track progress or changes over time.</span></td>

              <td class="entry" headers="d825419e56" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d825419e47" data-title="Property Name"><samp class="codeph apex_code">period</samp></td>

              <td class="entry" headers="d825419e50" data-title="Type">String</td>

              <td class="entry" headers="d825419e53" data-title="Description"><span class="ph" id="period"><a name="period"><!-- --></a>The time period between the current and last values, such as 'Daily', 'Weekly', 'Monthly', or 'Quarterly'. This indicates the frequency of KPI measurements.</span></td>

              <td class="entry" headers="d825419e56" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d825419e47" data-title="Property Name"><samp class="codeph apex_code">targetCompletionDate</samp></td>

              <td class="entry" headers="d825419e50" data-title="Type">Datetime</td>

              <td class="entry" headers="d825419e53" data-title="Description"><span class="ph" id="targetCompletionDate"><a name="targetCompletionDate"><!-- --></a>Target date for completion of the
                  goal.</span></td>

              <td class="entry" headers="d825419e56" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d825419e47" data-title="Property Name"><samp class="codeph apex_code">targetValue</samp></td>

              <td class="entry" headers="d825419e50" data-title="Type">Double</td>

              <td class="entry" headers="d825419e53" data-title="Description"><span class="ph" id="targetValue"><a name="targetValue"><!-- --></a>Target value for the goal.</span></td>

              <td class="entry" headers="d825419e56" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d825419e47" data-title="Property Name"><samp class="codeph apex_code">unit</samp></td>

              <td class="entry" headers="d825419e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ConnectInsightUnitEnum"><samp class="codeph apex_code">ConnectApi.​ConnectInsight​UnitEnum</samp></a></td>

              <td class="entry" headers="d825419e53" data-title="Description">Unit for an insight. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Count</samp></li>
                  <li class="li"><samp class="codeph apex_code">Currency</samp></li>
                  <li class="li"><samp class="codeph apex_code">Dollar</samp></li>
                  <li class="li"><samp class="codeph apex_code">Number</samp></li>
                  <li class="li"><samp class="codeph apex_code">Percent</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d825419e56" data-title="Available Version">59.0</td>

            </tr>

          </tbody>

        </table>