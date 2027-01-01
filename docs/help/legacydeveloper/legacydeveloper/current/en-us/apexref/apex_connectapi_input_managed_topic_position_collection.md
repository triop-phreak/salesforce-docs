---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 731d2385b26462901a40964a68524a37127cd55c9d1a45ca9bc153d2b9512637
title: ConnectApi.ManagedTopicPositionCollectionInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_managed_topic_position_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_managed_topic_position_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbfe1fdbe5c54633e0c12a35679ab2124d8cd030e653d226981df13a694586ca
description: A collection of relative positions of managed topics.
---
# ConnectApi.ManagedTopicPositionCollectionInput

A collection of relative positions of managed topics.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d672635e40">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d672635e43">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d672635e46">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d672635e49">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d672635e52">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d672635e40 d672635e52" data-title="Property"><samp class="codeph apex_code">managedTopic​Positions</samp></td>

              <td class="entry" headers="d672635e43" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_managed_topic_position.htm" title="Relative position of a managed topic.">ConnectApi.​ManagedTopic​PositionInput</a></samp>&gt;
              </td>

              <td class="entry" headers="d672635e46" data-title="Description">List of relative positions of managed topics. This list can include <samp class="codeph apex_code">Featured</samp> and <samp class="codeph apex_code">Navigational</samp> managed topics and doesn’t need to include all managed
                topics.<p class="p">For more information about reordering managed topics, see the example in <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedTopics_static_methods.htm#apex_ConnectAPI_ManagedTopics_reorderManagedTopics" title="Reorder the relative positions of managed topics in an Experience Cloud site.">reorderManagedTopics(communityId, managedTopicPositionCollection)</a>.</p>
              </td>

              <td class="entry" headers="d672635e49" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d672635e40 d672635e52" data-title="Property">32.0</td>

            </tr>

          </tbody>

        </table>