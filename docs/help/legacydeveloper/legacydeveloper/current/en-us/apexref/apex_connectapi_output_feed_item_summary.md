---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 5e3e121d74d3d0b3fcae203024a0f9e1a7c3a4ab276203204c74b73f60fcdba2
title: ConnectApi.FeedItemSummary
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_feed_item_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_item_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f3658c37a96b9582585a6f3db2f9cacfb1f46eb78fa266e91f2b0765ef7a28b
description: A feed item summary.
---
# ConnectApi.FeedItemSummary

A feed item summary.

Subclass of [ConnectApi.FeedEntitySummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_entity_summary.htm "The summary of a feed entity that is shared with a feed element.").

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d995628e47">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d995628e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d995628e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d995628e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d995628e47" data-title="Property Name"><samp class="codeph apex_code">capabilities</samp></td>

              <td class="entry" headers="d995628e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capabilities.htm#apex_connectapi_output_feed_element_capabilities" title="A container for all capabilities that can be included with a feed element."><samp class="codeph apex_code">ConnectApi.​FeedElement​Capabilities</samp></a></td>

              <td class="entry" headers="d995628e53" data-title="Description"><span class="ph" id="capabilities"><a name="capabilities"><!-- --></a>Container for all capabilities that can be included with
                  a feed item.</span></td>

              <td class="entry" headers="d995628e56" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d995628e47" data-title="Property Name"><samp class="codeph apex_code">header</samp></td>

              <td class="entry" headers="d995628e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_msg_body.htm#apex_connectapi_output_msg_body" title="Message body."><samp class="codeph apex_code">ConnectApi.​MessageBody</samp></a></td>

              <td class="entry" headers="d995628e53" data-title="Description"><span class="ph" id="header"><a name="header"><!-- --></a>Title of the post. This property contains renderable plain text
                  for all the message segments. If a client doesn’t know how to render a feed
                  element type, it should render this text.</span></td>

              <td class="entry" headers="d995628e56" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d995628e47" data-title="Property Name"><samp class="codeph apex_code">modifiedDate</samp></td>

              <td class="entry" headers="d995628e50" data-title="Type">Datetime</td>

              <td class="entry" headers="d995628e53" data-title="Description"><span class="ph" id="modifiedDate"><a name="modifiedDate"><!-- --></a>When the feed item was modified in the form of an ISO
                  8601 date string, for example, 2011-02-25T18:24:31.000Z.</span></td>

              <td class="entry" headers="d995628e56" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d995628e47" data-title="Property Name"><samp class="codeph apex_code">originalFeedItem</samp></td>

              <td class="entry" headers="d995628e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_reference.htm#apex_connectapi_output_reference" title="Reference to a record."><samp class="codeph apex_code">ConnectApi.​Reference</samp></a></td>

              <td class="entry" headers="d995628e53" data-title="Description"><span class="ph" id="originalFeedItem"><a name="originalFeedItem"><!-- --></a>Reference to the original feed item if this feed item
                  is a shared feed item; otherwise, <samp class="codeph apex_code"><span class="keyword">null</span></samp>.</span></td>

              <td class="entry" headers="d995628e56" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d995628e47" data-title="Property Name"><samp class="codeph apex_code">originalFeed​ItemActor</samp></td>

              <td class="entry" headers="d995628e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_actor.htm#apex_connectapi_output_actor" title="Actor."><samp class="codeph apex_code">ConnectApi.Actor</samp></a></td>

              <td class="entry" headers="d995628e53" data-title="Description"><span class="ph" id="originalFeedItemActor"><a name="originalFeedItemActor"><!-- --></a>If this feed item is a shared feed item,
                  information about the original poster of the feed item; otherwise, <samp class="codeph apex_code"><span class="keyword">null</span></samp>.</span></td>

              <td class="entry" headers="d995628e56" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d995628e47" data-title="Property Name"><samp class="codeph apex_code">photoUrl</samp></td>

              <td class="entry" headers="d995628e50" data-title="Type">String</td>

              <td class="entry" headers="d995628e53" data-title="Description"><span class="ph" id="photoUrl"><a name="photoUrl"><!-- --></a>URL of the photo associated with the feed item.</span></td>

              <td class="entry" headers="d995628e56" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d995628e47" data-title="Property Name"><samp class="codeph apex_code">visibility</samp></td>

              <td class="entry" headers="d995628e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#FeedItemTypeVisEnum"><samp class="codeph apex_code">ConnectApi.​FeedItemVisibility</samp></a></td>

              <td class="entry" headers="d995628e53" data-title="Description">
                <span class="ph" id="visibility"><a name="visibility"><!-- --></a>Specifies who can see a feed item. </span>
                <ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">AllUsers</samp>—Visibility is not limited to internal users.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">InternalUsers</samp>—Visibility is limited to internal users.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d995628e56" data-title="Available Version">39.0</td>

            </tr>

          </tbody>

        </table>