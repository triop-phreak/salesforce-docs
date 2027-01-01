---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 654a29b1a50d5c5e7a54867e58bcce739ac38efeb89533d349818c6f5298c613
title: ConnectApi.FeedEntitySummary
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_feed_entity_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_entity_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 141cc30efb9974ed54579ee9f9444e2b010dd6cef63217674c5d55dbb69e14bb
description: The summary of a feed entity that is shared with a feed element.
---
# ConnectApi.FeedEntitySummary

The summary of a feed entity that is shared with a feed element.

This class is abstract.

Superclass of:

- [ConnectApi.FeedItemSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_item_summary.htm "A feed item summary.")
- [ConnectApi.FeedEntityNotAvailableSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_entity_not_available_summary.htm "A summary when the feed entity isn’t available.")

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d994184e63">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d994184e66">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d994184e69">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d994184e72">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d994184e63" data-title="Property Name"><samp class="codeph apex_code">actor</samp></td>

              <td class="entry" headers="d994184e66" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_actor.htm#apex_connectapi_output_actor" title="Actor."><samp class="codeph apex_code">ConnectApi.Actor</samp></a></td>

              <td class="entry" headers="d994184e69" data-title="Description"><span class="ph" id="actor"><a name="actor"><!-- --></a>Entity that created the feed entity.</span></td>

              <td class="entry" headers="d994184e72" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d994184e63" data-title="Property Name"><samp class="codeph apex_code">body</samp></td>

              <td class="entry" headers="d994184e66" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_body.htm#apex_connectapi_output_feed_body" title="Feed body."><samp class="codeph apex_code">ConnectApi.​FeedBody</samp></a></td>

              <td class="entry" headers="d994184e69" data-title="Description"><span class="ph" id="body"><a name="body"><!-- --></a>Information about the feed entity.</span></td>

              <td class="entry" headers="d994184e72" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d994184e63" data-title="Property Name"><samp class="codeph apex_code">createdDate</samp></td>

              <td class="entry" headers="d994184e66" data-title="Type">Datetime</td>

              <td class="entry" headers="d994184e69" data-title="Description"><span class="ph" id="createdDate"><a name="createdDate"><!-- --></a>ISO 8601 date string, for example,
                  2011-02-25T18:24:31.000Z, when the entity was created.</span></td>

              <td class="entry" headers="d994184e72" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d994184e63" data-title="Property Name"><samp class="codeph apex_code">feedElementType</samp></td>

              <td class="entry" headers="d994184e66" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#FeedElementTypeEnum"><samp class="codeph apex_code">ConnectApi.​FeedElementType</samp></a></td>

              <td class="entry" headers="d994184e69" data-title="Description">
                <span class="ph" id="feedElementType"><a name="feedElementType"><!-- --></a>Type of feed entity.</span>
                <ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph nolang">Bundle</samp>—A container of feed elements. A bundle also has a body made up of message segments that can always be gracefully degraded to text-only values.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">FeedItem</samp>—A feed item has a single parent and is scoped to oneExperience Cloud site or across all Experience Cloud sites. A feed item can have capabilities such as bookmarks, canvas, content, comment, link, poll. Feed items have a body made up of message segments that can always be gracefully degraded to text-only values.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">Recommendation</samp>—A recommendation is a feed element with a recommendations capability. A recommendation suggests records to follow, groups to join, or applications that are helpful to the context user.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d994184e72" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d994184e63" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d994184e66" data-title="Type">String</td>

              <td class="entry" headers="d994184e69" data-title="Description"><span class="ph" id="id"><a name="id"><!-- --></a>18-character ID of the feed entity.</span></td>

              <td class="entry" headers="d994184e72" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d994184e63" data-title="Property Name"><samp class="codeph apex_code">isEntityAvailable</samp></td>

              <td class="entry" headers="d994184e66" data-title="Type">Boolean</td>

              <td class="entry" headers="d994184e69" data-title="Description"><span class="ph" id="isEntityAvailable"><a name="isEntityAvailable"><!-- --></a>Specifies whether the entity is available. If
                  <samp class="codeph apex_code"><span class="keyword">false</span></samp>, either the user doesn’t have
                  access to the entity or the entity was deleted.</span></td>

              <td class="entry" headers="d994184e72" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d994184e63" data-title="Property Name"><samp class="codeph apex_code">parent</samp></td>

              <td class="entry" headers="d994184e66" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_actorWithIdOutput.htm#apex_connectapi_output_actorWithIdOutput" title="Actor with ID."><samp class="codeph apex_code">ConnectApi.​ActorWithId</samp></a></td>

              <td class="entry" headers="d994184e69" data-title="Description"><span class="ph" id="parent"><a name="parent"><!-- --></a>Parent of the feed entity.</span></td>

              <td class="entry" headers="d994184e72" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d994184e63" data-title="Property Name"><samp class="codeph apex_code">relativeCreatedDate</samp></td>

              <td class="entry" headers="d994184e66" data-title="Type">String</td>

              <td class="entry" headers="d994184e69" data-title="Description"><span class="ph" id="relativeCreatedDate"><a name="relativeCreatedDate"><!-- --></a>Relative created date, for example, “2h
                  ago.”</span></td>

              <td class="entry" headers="d994184e72" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d994184e63" data-title="Property Name"><samp class="codeph apex_code">url</samp></td>

              <td class="entry" headers="d994184e66" data-title="Type">String</td>

              <td class="entry" headers="d994184e69" data-title="Description"><span class="ph" id="url"><a name="url"><!-- --></a>URL to the feed entity.</span></td>

              <td class="entry" headers="d994184e72" data-title="Available Version">39.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.FeedEntityShareCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_entity_share_capability.htm "If a feed element or comment has this capability, a feed entity is shared with it.")