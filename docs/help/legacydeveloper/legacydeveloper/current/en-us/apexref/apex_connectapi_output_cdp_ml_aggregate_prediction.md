---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f8a27fd472725cda2d584a900f8ec802b559e354fc4daed24f64039a523034d5
title: ConnectApi.CdpMlAggregatePrediction
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_ml_aggregate_prediction.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_ml_aggregate_prediction.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31936d2b2e267969d853387d84985fa6c942a7b497c96fcafc479f2259c84205
description: Represents a CDP machine-learning aggregate prediction.
---
# ConnectApi.CdpMlAggregatePrediction

Represents a CDP machine-learning aggregate prediction.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d867439e46">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d867439e49">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d867439e52">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d867439e55">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d867439e46" data-title="Property Name"><samp class="codeph apex_code">factors</samp></td>

              <td class="entry" headers="d867439e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_ml_aggregate_predict_condition.htm" title="CDP machine-learning aggregate prediction contribution."><samp class="codeph apex_code">ConnectApi.CdpMlAggregatePredictCondition</samp></a>&gt;
              </td>

              <td class="entry" headers="d867439e52" data-title="Description"><span class="ph" id="factors"><a name="factors"><!-- --></a>Top factors associated with this aggregate prediction.</span></td>

              <td class="entry" headers="d867439e55" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d867439e46" data-title="Property Name"><samp class="codeph apex_code">prescriptions</samp></td>

              <td class="entry" headers="d867439e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_ml_aggregate_predict_condition.htm" title="CDP machine-learning aggregate prediction contribution."><samp class="codeph apex_code">ConnectApi.CdpMlAggregatePredictCondition</samp></a>&gt;
              </td>

              <td class="entry" headers="d867439e52" data-title="Description"><span class="ph" id="prescriptions"><a name="prescriptions"><!-- --></a>Prescriptions associated with this aggregate prediction.</span></td>

              <td class="entry" headers="d867439e55" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d867439e46" data-title="Property Name"><samp class="codeph apex_code">status</samp></td>

              <td class="entry" headers="d867439e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CdpMlPredictAggregateFunctionStatusEnum"><samp class="codeph apex_code">
                    CdpMlPredictAggregateFunctionStatusEnum</samp></a>
              </td>

              <td class="entry" headers="d867439e52" data-title="Description">
                Status of the prediction aggregate function.
                <ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Error</samp></li>
                  <li class="li"><samp class="codeph apex_code">Success</samp></li>
                </ul>

              </td>

              <td class="entry" headers="d867439e55" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d867439e46" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d867439e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CdpMlPredictAggregateFunctionTypeEnum"><samp class="codeph apex_code">
                    CdpMlPredictAggregateFunctionTypeEnum</samp></a>
              </td>

              <td class="entry" headers="d867439e52" data-title="Description">
                Type of the prediction aggregate function.
                <ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Average</samp></li>
                  <li class="li"><samp class="codeph apex_code">Median</samp></li>
                  <li class="li"><samp class="codeph apex_code">Sum</samp></li>
                </ul>

              </td>

              <td class="entry" headers="d867439e55" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d867439e46" data-title="Property Name"><samp class="codeph apex_code">value</samp></td>

              <td class="entry" headers="d867439e49" data-title="Type">Double</td>

              <td class="entry" headers="d867439e52" data-title="Description"><span class="ph" id="value"><a name="value"><!-- --></a>Value of the aggregate prediction.</span></td>

              <td class="entry" headers="d867439e55" data-title="Available Version">59.0</td>

            </tr>

          </tbody>

        </table>