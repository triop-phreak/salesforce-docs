---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1ee3f58df229d2cfc95beda8cd5676d7bb77a089dd02a940c3c403397ceb7ce1
title: ConnectApi.CdpMlPredictResult
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_ml_predict_result.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_ml_predict_result.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 613463fc736315d851a096be426ef83e4c82c7f0219586eb5d42fe6f94b4b63e
description: Represents a CDP machine-learning prediction result.
---
# ConnectApi.CdpMlPredictResult

Represents a CDP machine-learning prediction result.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d868149e46">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d868149e49">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d868149e52">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d868149e55">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d868149e46" data-title="Property Name"><samp class="codeph apex_code">aggregatePredictions</samp></td>

              <td class="entry" headers="d868149e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_ml_aggregate_prediction.htm" title="Represents a CDP machine-learning aggregate prediction."><samp class="codeph apex_code">ConnectApi.CdpMlAggregatePrediction</samp></a>&gt;
              </td>

              <td class="entry" headers="d868149e52" data-title="Description"><span class="ph" id="aggregatePredictions"><a name="aggregatePredictions"><!-- --></a>List of aggregate results.</span></td>

              <td class="entry" headers="d868149e55" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d868149e46" data-title="Property Name"><samp class="codeph apex_code">model</samp></td>

              <td class="entry" headers="d868149e49" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_asset_reference.htm" title="Model asset reference used as part of the prediction request."><samp class="codeph apex_code">ConnectApi.CdpAssetReference</samp></a></td>

              <td class="entry" headers="d868149e52" data-title="Description"><span class="ph" id="model"><a name="model"><!-- --></a>Model asset reference used as part of the prediction request.</span></td>

              <td class="entry" headers="d868149e55" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d868149e46" data-title="Property Name"><samp class="codeph apex_code">predictionType</samp></td>

              <td class="entry" headers="d868149e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CdpMlModelPredictionTypeEnum"><samp class="codeph apex_code">
                    CdpMlModelPredictionTypeEnum</samp></a>
              </td>

              <td class="entry" headers="d868149e52" data-title="Description">
                Type of the model prediction.
                <ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">BinaryClassification</samp>-Binary classification.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Generic</samp>-Generic/unknown.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">MulticlassClassification</samp>-Multiclass classification.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Regression</samp>-Regression.
                  </li>
                </ul>

              </td>

              <td class="entry" headers="d868149e55" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d868149e46" data-title="Property Name"><samp class="codeph apex_code">predictions</samp></td>

              <td class="entry" headers="d868149e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_ml_prediction_base.htm" title="Prediction result."><samp class="codeph apex_code">ConnectApi.CdpMlPredictionBase</samp></a>&gt;
              </td>

              <td class="entry" headers="d868149e52" data-title="Description"><span class="ph" id="predictions"><a name="predictions"><!-- --></a>A list of prediction results.</span></td>

              <td class="entry" headers="d868149e55" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d868149e46" data-title="Property Name"><samp class="codeph apex_code">settings</samp></td>

              <td class="entry" headers="d868149e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_ml_predict_settings.htm" title="Prediction settings."><samp class="codeph apex_code">ConnectApi.CdpMlPredictSettings</samp></a>
              </td>

              <td class="entry" headers="d868149e52" data-title="Description"><span class="ph" id="settings"><a name="settings"><!-- --></a>Settings used for the prediction.</span></td>

              <td class="entry" headers="d868149e55" data-title="Available Version">59.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [predict(predict)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpMachineLearning_static_methods.htm#apex_ConnectAPI_CdpMachineLearning_predict_1 "Make a prediction using a specified model and parameters. This request is synchronous.")