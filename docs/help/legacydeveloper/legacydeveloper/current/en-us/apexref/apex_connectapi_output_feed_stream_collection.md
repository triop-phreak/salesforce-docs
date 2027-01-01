---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 3dedc38dea38d78ae4c215577983d0a2bdc9df590152eeb23b9287bd31707945
title: ConnectApi.ChatterStreamPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_feed_stream_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_stream_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a4aebc066e95a672caa899152882e2fa09d13cd9820c19a97fc687bce39db5d
description: A collection of Chatter feed streams.
---
# ConnectApi.ChatterStreamPage

A collection of Chatter feed streams.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d998501e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d998501e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d998501e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d998501e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d998501e27" data-title="Property Name"><samp class="codeph apex_code">currentPageUrl</samp></td>
              <td class="entry" headers="d998501e29" data-title="Type">String</td>
              <td class="entry" headers="d998501e31" data-title="Description"><span class="ph" id="currentPageUrl"><a name="currentPageUrl"><!-- --></a>URL to the current page of streams.</span></td>
              <td class="entry" headers="d998501e33" data-title="Available Version">39.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d998501e27" data-title="Property Name"><samp class="codeph apex_code">items</samp></td>
              <td class="entry" headers="d998501e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_stream.htm#apex_connectapi_output_feed_stream" title="A Chatter feed stream."><samp class="codeph apex_code">ConnectApi.​ChatterStream</samp></a>&gt;
              </td>
              <td class="entry" headers="d998501e31" data-title="Description"><span class="ph" id="items"><a name="items"><!-- --></a>List of streams.</span></td>
              <td class="entry" headers="d998501e33" data-title="Available Version">39.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d998501e27" data-title="Property Name"><samp class="codeph apex_code">nextPageUrl</samp></td>
              <td class="entry" headers="d998501e29" data-title="Type">String</td>
              <td class="entry" headers="d998501e31" data-title="Description">
                <span class="ph" id="nextPageUrl"><a name="nextPageUrl"><!-- --></a>URL to the next page of streams.</span>
                <p class="p" id="nextPageNull"><a name="nextPageNull"><!-- --></a>In version
                  39.0, all streams are included in <samp class="codeph apex_code">currentPageUrl</samp> and <samp class="codeph apex_code">nextPageUrl</samp>
                  is <samp class="codeph apex_code"><span class="keyword">null</span></samp>.</p>
              </td>
              <td class="entry" headers="d998501e33" data-title="Available Version">39.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d998501e27" data-title="Property Name"><samp class="codeph apex_code">total</samp></td>
              <td class="entry" headers="d998501e29" data-title="Type">Integer</td>
              <td class="entry" headers="d998501e31" data-title="Description"><span class="ph" id="total"><a name="total"><!-- --></a>Total number of streams in the collection.</span></td>
              <td class="entry" headers="d998501e33" data-title="Available Version">39.0</td>
            </tr>
          </tbody>
        </table>