---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 9991c1bb7d1426adc3b79812fe3dd9a00d53540ca8a4ad52ce84fda38865d6a1
title: ConnectApi.ActivationAdditionalAttributesConfigInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_activation_additional_attributes_config.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_activation_additional_attributes_config.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: da3a8ee4aed6dc3c7b0cf30f7e1aa36756522ed63c9f5184b229c4be430f1d54
description: Represents the additional attributes configuration for the market segment activation input.
---
# ConnectApi.ActivationAdditionalAttributesConfigInput

Represents the additional attributes configuration for the market segment activation input.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d539838e26">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d539838e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d539838e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d539838e32">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d539838e34">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property"><samp class="codeph apex_code">activationPlatformAttrId</samp></td>
              <td class="entry" headers="d539838e28" data-title="Type">String</td>
              <td class="entry" headers="d539838e30" data-title="Description"><span class="ph" id="activationPlatformAttrId"><a name="activationPlatformAttrId"><!-- --></a>Activation platform attribute ID.</span></td>
              <td class="entry" headers="d539838e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property"><samp class="codeph apex_code">dataSourceType</samp></td>
              <td class="entry" headers="d539838e28" data-title="Type">String</td>
              <td class="entry" headers="d539838e30" data-title="Description"><span class="ph" id="dataSourceType"><a name="dataSourceType"><!-- --></a>Type of data source.</span></td>
              <td class="entry" headers="d539838e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property"><samp class="codeph apex_code">entityName</samp></td>
              <td class="entry" headers="d539838e28" data-title="Type">String</td>
              <td class="entry" headers="d539838e30" data-title="Description"><span class="ph" id="entityName"><a name="entityName"><!-- --></a>Name of the entity.</span></td>
              <td class="entry" headers="d539838e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property"><samp class="codeph apex_code">filterExpression</samp></td>
              <td class="entry" headers="d539838e28" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_attribute_filter.htm" title="Represents the attribute filter input."><samp class="codeph apex_code">ConnectApi.AttributeFilterInput</samp>&gt;</a>
              </td>
              <td class="entry" headers="d539838e30" data-title="Description"><span class="ph" id="filterExpression"><a name="filterExpression"><!-- --></a>Attribute filter expression.</span></td>
              <td class="entry" headers="d539838e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property"><samp class="codeph apex_code">isRolluppable</samp></td>
              <td class="entry" headers="d539838e28" data-title="Type">Boolean</td>
              <td class="entry" headers="d539838e30" data-title="Description"><span class="ph" id="isRolluppable"><a name="isRolluppable"><!-- --></a>Indicates whether the attribute can roll up (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or
                  not (<samp class="codeph apex_code"><span class="keyword">false</span></samp>).</span></td>
              <td class="entry" headers="d539838e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property"><samp class="codeph apex_code">label</samp></td>
              <td class="entry" headers="d539838e28" data-title="Type">String</td>
              <td class="entry" headers="d539838e30" data-title="Description"><span class="ph" id="label"><a name="label"><!-- --></a>Label of the attribute.</span></td>
              <td class="entry" headers="d539838e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property"><samp class="codeph apex_code">name</samp></td>
              <td class="entry" headers="d539838e28" data-title="Type">String</td>
              <td class="entry" headers="d539838e30" data-title="Description"><span class="ph" id="name"><a name="name"><!-- --></a>Name of the attribute.</span></td>
              <td class="entry" headers="d539838e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property"><samp class="codeph apex_code">preferredName</samp></td>
              <td class="entry" headers="d539838e28" data-title="Type">String</td>
              <td class="entry" headers="d539838e30" data-title="Description"><span class="ph" id="preferredName"><a name="preferredName"><!-- --></a>Preferred name of the attribute.</span></td>
              <td class="entry" headers="d539838e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property"><samp class="codeph apex_code">queryPathConfig</samp></td>
              <td class="entry" headers="d539838e28" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_query_path_config.htm" title="Represents the query path configuration input."><samp class="codeph apex_code">ConnectApi.QueryPathInputConfig</samp>&gt;</a>
              </td>
              <td class="entry" headers="d539838e30" data-title="Description"><span class="ph" id="queryPathConfig"><a name="queryPathConfig"><!-- --></a>Query path from the <samp class="codeph apex_code">activateOn</samp> entity to the
                  additional attribute entity.</span></td>
              <td class="entry" headers="d539838e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property"><samp class="codeph apex_code">referenceAttributeName</samp></td>
              <td class="entry" headers="d539838e28" data-title="Type">String</td>
              <td class="entry" headers="d539838e30" data-title="Description"><span class="ph" id="referenceAttributeName"><a name="referenceAttributeName"><!-- --></a>Developer name of the reference attribute.</span></td>
              <td class="entry" headers="d539838e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property"><samp class="codeph apex_code">source</samp></td>

              <td class="entry" headers="d539838e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#DataExportAttributeSourceEnum"><samp class="codeph apex_code">DataExportAttributeSourceEnum</samp></a></td>

              <td class="entry" headers="d539838e30" data-title="Description">Activation attribute source.<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Direct</samp></li>
                  <li class="li"><samp class="codeph nolang">Related</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d539838e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d539838e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#DataExportAttributeTypeEnum"><samp class="codeph apex_code">DataExportAttributeTypeEnum</samp></a></td>

              <td class="entry" headers="d539838e30" data-title="Description">Type of activation attribute.<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Computed_Dimension</samp></li>
                  <li class="li"><samp class="codeph nolang">Computed_Measure</samp></li>
                  <li class="li"><samp class="codeph nolang">Model</samp></li>
                  <li class="li"><samp class="codeph nolang">Model_Related</samp></li>
                  <li class="li"><samp class="codeph nolang">Non_Aggregatable_Computed_Measure</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d539838e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d539838e26 d539838e34" data-title="Property">60.0</td>
            </tr>
          </tbody>
        </table>