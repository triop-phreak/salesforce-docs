---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b76c13b8dcfabae0112d5d2545410e00d64fbf542356f889bead2f8d3102e5eb
title: ConnectApi.DataGraphObjectData
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_data_graph_object_data.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_data_graph_object_data.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86780f1dc36832316a5aa96f7c1181f00a39dc5cdd03a4f6ae07523588b718a0
description: Represents object metadata for a data graph.
---
# ConnectApi.DataGraphObjectData

Represents object metadata for a data graph.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d932976e46">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d932976e49">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d932976e52">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d932976e55">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d932976e46" data-title="Property Name"><samp class="codeph apex_code">dataGraphSourceDevName</samp></td>

              <td class="entry" headers="d932976e49" data-title="Type">String</td>

              <td class="entry" headers="d932976e52" data-title="Description"><span class="ph" id="dataGraphSourceDevName"><a name="dataGraphSourceDevName"><!-- --></a>Developer name of the source data graph for the data object.</span></td>

              <td class="entry" headers="d932976e55" data-title="Available Version">61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d932976e46" data-title="Property Name"><samp class="codeph apex_code">developerName</samp></td>

              <td class="entry" headers="d932976e49" data-title="Type">String</td>

              <td class="entry" headers="d932976e52" data-title="Description"><span class="ph" id="developerName"><a name="developerName"><!-- --></a>Developer name of the data object for the data graph.</span></td>

              <td class="entry" headers="d932976e55" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d932976e46" data-title="Property Name"><samp class="codeph apex_code">fields</samp></td>

              <td class="entry" headers="d932976e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_data_graph_field.htm#apex_connectapi_output_data_graph_field" title="Represents a field of a data graph."><samp class="codeph apex_code">ConnectApi.DataGraphField</samp></a>&gt;
              </td>

              <td class="entry" headers="d932976e52" data-title="Description"><span class="ph" id="fields"><a name="fields"><!-- --></a>List of fields for the data object of the data graph.</span></td>

              <td class="entry" headers="d932976e55" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d932976e46" data-title="Property Name"><samp class="codeph apex_code">filterCriteria</samp></td>

              <td class="entry" headers="d932976e49" data-title="Type">String</td>

              <td class="entry" headers="d932976e52" data-title="Description"><span class="ph" id="filterCriteria"><a name="filterCriteria"><!-- --></a>Filter criteria for the data object of the data graph.</span></td>

              <td class="entry" headers="d932976e55" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d932976e46" data-title="Property Name"><samp class="codeph apex_code">memberDmoName</samp></td>

              <td class="entry" headers="d932976e49" data-title="Type">String</td>

              <td class="entry" headers="d932976e52" data-title="Description"><span class="ph" id="memberDmoName"><a name="memberDmoName"><!-- --></a>Name of the member Data Model Object (DMO) for the data graph.</span></td>

              <td class="entry" headers="d932976e55" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d932976e46" data-title="Property Name"><samp class="codeph apex_code">paths</samp></td>

              <td class="entry" headers="d932976e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_data_graph_relationship.htm#apex_connectapi_output_data_graph_relationship" title="Represents the relationship of a field of the object data for the data graph."><samp class="codeph apex_code">ConnectApi.DataGraphRelationship</samp></a>&gt;
              </td>

              <td class="entry" headers="d932976e52" data-title="Description"><span class="ph" id="paths"><a name="paths"><!-- --></a>List of data path relationships for the object data of the data graph.</span></td>

              <td class="entry" headers="d932976e55" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d932976e46" data-title="Property Name"><samp class="codeph apex_code">recencyCriteria</samp></td>

              <td class="entry" headers="d932976e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recency_criteria.htm#apex_connectapi_output_recency_criteria" title="Represents recency criteria of the object data for a data graph."><samp class="codeph apex_code">ConnectApi.RecencyCriteria</samp></a>&gt;
              </td>

              <td class="entry" headers="d932976e52" data-title="Description"><span class="ph" id="recencyCriteria"><a name="recencyCriteria"><!-- --></a>List of recency criteria for the object data of the data graph.</span></td>

              <td class="entry" headers="d932976e55" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d932976e46" data-title="Property Name"><samp class="codeph apex_code">relatedObjects</samp></td>

              <td class="entry" headers="d932976e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="#apex_connectapi_output_data_graph_object_data" title="Represents object metadata for a data graph."><samp class="codeph apex_code">ConnectApi.DataGraphObjectData</samp></a>&gt;
              </td>

              <td class="entry" headers="d932976e52" data-title="Description"><span class="ph" id="relatedObjects"><a name="relatedObjects"><!-- --></a>Recursive list of related data objects for the data graph.</span></td>

              <td class="entry" headers="d932976e55" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d932976e46" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d932976e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#DataGraphObjectTypeEnum">
                  <samp class="codeph apex_code">DataGraphObjectTypeEnum</samp></a>
              </td>

              <td class="entry" headers="d932976e52" data-title="Description">
                <span class="ph" id="type"><a name="type"><!-- --></a>Data type of the data object for the data graph.</span>
                <ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Adg</samp></li>
                  <li class="li"><samp class="codeph nolang">AdgActivationAudience</samp></li>
                  <li class="li"><samp class="codeph nolang">AdgExternal</samp></li>
                  <li class="li"><samp class="codeph nolang">Bridge</samp></li>
                  <li class="li"><samp class="codeph nolang">Calculated</samp></li>
                  <li class="li"><samp class="codeph nolang">CalculatedRealTime</samp></li>
                  <li class="li"><samp class="codeph nolang">CalculatedStreaming</samp></li>
                  <li class="li"><samp class="codeph nolang">Curated</samp></li>
                  <li class="li"><samp class="codeph nolang">Custom</samp></li>
                  <li class="li"><samp class="codeph nolang">Derived</samp></li>
                  <li class="li"><samp class="codeph nolang">MlPrediction</samp></li>
                  <li class="li"><samp class="codeph nolang">ObjectTypeUnspecified</samp></li>
                  <li class="li"><samp class="codeph nolang">Package</samp></li>
                  <li class="li"><samp class="codeph nolang">SegmentMembership</samp></li>
                  <li class="li"><samp class="codeph nolang">Standard</samp></li>
                  <li class="li"><samp class="codeph nolang">System</samp></li>
                  <li class="li"><samp class="codeph nolang">Transform</samp></li>
                </ul>

              </td>

              <td class="entry" headers="d932976e55" data-title="Available Version">59.0</td>

            </tr>

          </tbody>

        </table>