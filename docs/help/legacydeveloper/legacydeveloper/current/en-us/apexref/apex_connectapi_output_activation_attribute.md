---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 599bee32c26d5843db29f05289aa5e0fbd31c3fbf08718e01e39782743cca47c
title: ConnectApi.ActivationAttribute
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_activation_attribute.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_activation_attribute.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0070d07ff77018268919d186b6cf85500ff80fed48bbcce9a5080d7fb655174a
description: Represents the activation attribute output.
---
# ConnectApi.ActivationAttribute

Represents the activation attribute output.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d790611e26">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d790611e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d790611e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d790611e32">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d790611e26" data-title="Property Name"><samp class="codeph apex_code">activationPlatformAttrId</samp></td>
              <td class="entry" headers="d790611e28" data-title="Type">String</td>
              <td class="entry" headers="d790611e30" data-title="Description"><span class="ph" id="activationPlatformAttrId"><a name="activationPlatformAttrId"><!-- --></a>ID of the activation platform attribute.</span></td>
              <td class="entry" headers="d790611e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d790611e26" data-title="Property Name"><samp class="codeph apex_code">attributeLabel</samp></td>
              <td class="entry" headers="d790611e28" data-title="Type">String</td>
              <td class="entry" headers="d790611e30" data-title="Description"><span class="ph" id="attributeLabel"><a name="attributeLabel"><!-- --></a>Label of the activation attribute.</span></td>
              <td class="entry" headers="d790611e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d790611e26" data-title="Property Name"><samp class="codeph apex_code">attributeName</samp></td>
              <td class="entry" headers="d790611e28" data-title="Type">String</td>
              <td class="entry" headers="d790611e30" data-title="Description"><span class="ph" id="attributeName"><a name="attributeName"><!-- --></a>Name of the activation attribute.</span></td>
              <td class="entry" headers="d790611e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d790611e26" data-title="Property Name"><samp class="codeph apex_code">curatedFieldId</samp></td>
              <td class="entry" headers="d790611e28" data-title="Type">String</td>
              <td class="entry" headers="d790611e30" data-title="Description"><span class="ph" id="curatedFieldId"><a name="curatedFieldId"><!-- --></a>Curated ID field for the activation attribute.</span></td>
              <td class="entry" headers="d790611e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d790611e26" data-title="Property Name"><samp class="codeph apex_code">dataSourceType</samp></td>
              <td class="entry" headers="d790611e28" data-title="Type">String</td>
              <td class="entry" headers="d790611e30" data-title="Description"><span class="ph" id="dataSourceType"><a name="dataSourceType"><!-- --></a>Data source type for the activation attribute.</span></td>
              <td class="entry" headers="d790611e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d790611e26" data-title="Property Name"><samp class="codeph apex_code">entityName</samp></td>
              <td class="entry" headers="d790611e28" data-title="Type">String</td>
              <td class="entry" headers="d790611e30" data-title="Description"><span class="ph" id="entityName"><a name="entityName"><!-- --></a>Entity name of the activation attribute.</span></td>
              <td class="entry" headers="d790611e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d790611e26" data-title="Property Name"><samp class="codeph apex_code">filterExpression</samp></td>

              <td class="entry" headers="d790611e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_attribute_filter_expression.htm" title="Represents the activation attribute filter expression."><samp class="codeph apex_code">ConnectApi.AttributeFilterExpression</samp></a></td>
              <td class="entry" headers="d790611e30" data-title="Description"><span class="ph" id="filterExpression"><a name="filterExpression"><!-- --></a>Filter expression for the activation attribute.</span></td>
              <td class="entry" headers="d790611e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d790611e26" data-title="Property Name"><samp class="codeph apex_code">path</samp></td>
              <td class="entry" headers="d790611e28" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_query_path_config_list.htm" title="Represents a list of query path configurations."><samp class="codeph apex_code">ConnectApi.​QueryPathConfigList</samp></a>&gt;
              </td>
              <td class="entry" headers="d790611e30" data-title="Description"><span class="ph" id="path"><a name="path"><!-- --></a>Query path for the activation attributes.</span></td>
              <td class="entry" headers="d790611e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d790611e26" data-title="Property Name"><samp class="codeph apex_code">preferredName</samp></td>
              <td class="entry" headers="d790611e28" data-title="Type">String</td>
              <td class="entry" headers="d790611e30" data-title="Description"><span class="ph" id="preferredName"><a name="preferredName"><!-- --></a>Preferred name of the activation attribute.</span></td>
              <td class="entry" headers="d790611e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d790611e26" data-title="Property Name"><samp class="codeph apex_code">refAttrDeveloperName</samp></td>
              <td class="entry" headers="d790611e28" data-title="Type">String</td>
              <td class="entry" headers="d790611e30" data-title="Description"><span class="ph" id="refAttrDeveloperName"><a name="refAttrDeveloperName"><!-- --></a>Developer name of the referrence attribute.</span></td>
              <td class="entry" headers="d790611e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d790611e26" data-title="Property Name"><samp class="codeph apex_code">source</samp></td>

              <td class="entry" headers="d790611e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#DataExportAttributeSourceEnum"><samp class="codeph apex_code">DataExportAttributeSourceEnum</samp></a></td>

              <td class="entry" headers="d790611e30" data-title="Description">Activation attribute source.<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Direct</samp></li>
                  <li class="li"><samp class="codeph nolang">Related</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d790611e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d790611e26" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d790611e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#DataExportAttributeTypeEnum"><samp class="codeph apex_code">DataExportAttributeTypeEnum</samp></a></td>

              <td class="entry" headers="d790611e30" data-title="Description">Type of activation attribute.<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Computed_Dimension</samp></li>
                  <li class="li"><samp class="codeph nolang">Computed_Measure</samp></li>
                  <li class="li"><samp class="codeph nolang">Model</samp></li>
                  <li class="li"><samp class="codeph nolang">Model_Related</samp></li>
                  <li class="li"><samp class="codeph nolang">Non_Aggregatable_Computed_Measure</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d790611e32" data-title="Available Version">60.0</td>
            </tr>
          </tbody>
        </table>