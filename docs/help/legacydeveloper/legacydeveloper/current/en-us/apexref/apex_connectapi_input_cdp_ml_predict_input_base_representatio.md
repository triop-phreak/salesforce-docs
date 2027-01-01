---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 8e638139ed27937fc0df2ae1d5658c7b25c6213442da1d47d33d24d221218357
title: ConnectApi.CdpMlBasePredictInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_cdp_ml_predict_input_base_representatio.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_ml_predict_input_base_representatio.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1804cd0d9bfb6cf01ddae373eb6c11f157382e930b80eb7bb726cba8f78c337
description: Base input representation for a prediction request.
---
# ConnectApi.CdpMlBasePredictInput

Base input representation for a prediction request.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d592044e46">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d592044e49">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d592044e52">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d592044e55">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d592044e58">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d592044e46 d592044e58" data-title="Property"><samp class="codeph apex_code">model</samp></td>

              <td class="entry" headers="d592044e49" data-title="Type">
                <samp class="codeph apex_code">
                  <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_asset_reference.htm" title="Refernce to the model asset to use for the prediction request.">ConnectApi.CdpAssetReferenceInput</a></samp>
              </td>

              <td class="entry" headers="d592044e52" data-title="Description"><span class="ph" id="model"><a name="model"><!-- --></a>A reference to the model to use to generate the prediction.</span></td>

              <td class="entry" headers="d592044e55" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d592044e46 d592044e58" data-title="Property">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d592044e46 d592044e58" data-title="Property"><samp class="codeph apex_code">settings</samp></td>

              <td class="entry" headers="d592044e49" data-title="Type">
                <samp class="codeph apex_code">
                  <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_ml_predict_settings.htm" title="Input representation for the model settings used to generate a prediction.">ConnectApi.CdpMlPredictSettingsInput</a></samp>
              </td>

              <td class="entry" headers="d592044e52" data-title="Description"><span class="ph" id="settings"><a name="settings"><!-- --></a>The model configuration settings to use to generate the prediction.</span></td>

              <td class="entry" headers="d592044e55" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d592044e46 d592044e58" data-title="Property">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d592044e46 d592044e58" data-title="Property"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d592044e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CdpMlPredictTypeEnum"><samp class="codeph apex_code">
                    CdpMlPredictTypeEnum</samp></a>
              </td>

              <td class="entry" headers="d592044e52" data-title="Description">
                Type of input data for the prediction.
                <ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">RawData</samp>-Raw data.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">RecordOverrides</samp>-Record IDs with user-provided overrides.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Records</samp>-Record IDs.
                  </li>
                </ul>

              </td>

              <td class="entry" headers="d592044e55" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d592044e46 d592044e58" data-title="Property">59.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [predict(predict)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpMachineLearning_static_methods.htm#apex_ConnectAPI_CdpMachineLearning_predict_1 "Make a prediction using a specified model and parameters. This request is synchronous.")