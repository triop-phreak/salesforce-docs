---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b4c0c4ee22c0bafb7205f06504419e66daa108c9ff769aa67001d7a04fff872f
title: ConnectApi.ActivationTargetInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_activation_target.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_activation_target.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75ef020ea006c131ffc74162210bc5046facf0c8f47b9fa1aefdacb6294e8826
description: Input details for the activation target.
---
# ConnectApi.ActivationTargetInput

Input details for the activation target.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d545884e46">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d545884e49">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d545884e52">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d545884e55">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d545884e58">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d545884e46 d545884e58" data-title="Property"><samp class="codeph apex_code">connector</samp></td>

              <td class="entry" headers="d545884e49" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_data_connector.htm" title="Input details for the data connector."><samp class="codeph apex_code">ConnectApi.DataConnectorInput</samp></a></td>

              <td class="entry" headers="d545884e52" data-title="Description"><span class="ph" id="connector"><a name="connector"><!-- --></a>Details about the connector for the activation target.</span></td>

              <td class="entry" headers="d545884e55" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d545884e46 d545884e58" data-title="Property">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d545884e46 d545884e58" data-title="Property"><samp class="codeph apex_code">dataSpaceName</samp></td>

              <td class="entry" headers="d545884e49" data-title="Type">String</td>

              <td class="entry" headers="d545884e52" data-title="Description"><span class="ph" id="dataSpaceName"><a name="dataSpaceName"><!-- --></a>Data space name for the activation target.</span></td>

              <td class="entry" headers="d545884e55" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d545884e46 d545884e58" data-title="Property">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d545884e46 d545884e58" data-title="Property"><samp class="codeph apex_code">description</samp></td>

              <td class="entry" headers="d545884e49" data-title="Type">String</td>

              <td class="entry" headers="d545884e52" data-title="Description"><span class="ph" id="description"><a name="description"><!-- --></a>Description of the activation target.</span></td>

              <td class="entry" headers="d545884e55" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d545884e46 d545884e58" data-title="Property">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d545884e46 d545884e58" data-title="Property"><samp class="codeph apex_code">egressProperties</samp></td>

              <td class="entry" headers="d545884e49" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_egress_properties.htm" title="Represents the input details for egress properties of the activation target."><samp class="codeph apex_code">ConnectApi.EgressPropertiesInput</samp></a></td>

              <td class="entry" headers="d545884e52" data-title="Description"><span class="ph" id="egressProperties"><a name="egressProperties"><!-- --></a>Egress properties for the activation target, which are
                  applicable only for file-based activation targets.</span></td>

              <td class="entry" headers="d545884e55" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d545884e46 d545884e58" data-title="Property">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d545884e46 d545884e58" data-title="Property"><samp class="codeph apex_code">isCappingEnabled</samp></td>

              <td class="entry" headers="d545884e49" data-title="Type">Boolean</td>

              <td class="entry" headers="d545884e52" data-title="Description"><span class="ph" id="isCappingEnabled"><a name="isCappingEnabled"><!-- --></a>Indicates whether communication capping is enabled for
                  the activation target <samp class="codeph apex_code">(<span class="keyword">true</span>)</samp> or not
                  <samp class="codeph apex_code">(<span class="keyword">false</span>)</samp>.</span></td>

              <td class="entry" headers="d545884e55" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d545884e46 d545884e58" data-title="Property">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d545884e46 d545884e58" data-title="Property"><samp class="codeph apex_code">name</samp></td>

              <td class="entry" headers="d545884e49" data-title="Type">String</td>

              <td class="entry" headers="d545884e52" data-title="Description"><span class="ph" id="name"><a name="name"><!-- --></a>Name of the activation target.</span></td>

              <td class="entry" headers="d545884e55" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d545884e46 d545884e58" data-title="Property">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d545884e46 d545884e58" data-title="Property"><samp class="codeph apex_code">platformType</samp></td>

              <td class="entry" headers="d545884e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#DataConnectorTypeEnum"><samp class="codeph apex_code">
                    DataConnectorTypeEnum</samp></a>
              </td>

              <td class="entry" headers="d545884e52" data-title="Description">
                Data connector type of the activation target.
                <ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">AmazonS3</samp></li>
                  <li class="li"><samp class="codeph apex_code">AzureBlob</samp></li>
                  <li class="li"><samp class="codeph apex_code">DataCloud</samp></li>
                  <li class="li"><samp class="codeph apex_code">GoogleCloudStorage</samp></li>
                  <li class="li"><samp class="codeph apex_code">SalesforceMarketingCloud</samp></li>
                  <li class="li"><samp class="codeph apex_code">Sftp</samp></li>
                </ul>

              </td>

              <td class="entry" headers="d545884e55" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d545884e46 d545884e58" data-title="Property">60.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [createActivationTarget(input)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpActivationTarget_static_methods.htm#apex_ConnectAPI_CdpActivationTarget_createActivationTarget_3 "Create an activation target.")
- [updateActivationTarget(activationTargetId, input)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpActivationTarget_static_methods.htm#apex_ConnectAPI_CdpActivationTarget_updateActivationTarget_2 "Update an activation target.")