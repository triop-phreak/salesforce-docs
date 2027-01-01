---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 56234693467191052f570643d8310f14d3db5d69fc188be457b34de956032b13
title: ConnectApi.StatusCapabilityInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_status_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_status_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c49dedc9b5979da3c898cf19b90d09af70801c442fff26205081c03a4a73620f
description: Change the status of a feed post or comment.
---
# ConnectApi.StatusCapabilityInput

Change the status of a feed post or comment.

This class is a subclass of [ConnectApi.FeedElementCapabilityInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_feed_element_capability.htm#apex_connectapi_input_feed_element_capability "A feed element capability.").

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d733945e47">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d733945e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d733945e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d733945e56">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d733945e59">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d733945e47 d733945e59" data-title="Property"><samp class="codeph apex_code">feedEntityStatus</samp></td>

              <td class="entry" headers="d733945e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#FeedEntityStatusEnum"><samp class="codeph apex_code">ConnectApi.​FeedEntityStatus</samp></a></td>

              <td class="entry" headers="d733945e53" data-title="Description">Status of the feed post or comment. Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Draft</samp>—The feed post isn’t published but is visible to the author and users with Modify All Data or View All Data permission. Comments can’t be drafts.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Isolated</samp>—The feed post or comment is isolated, and only admins can see it.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">PendingReview</samp>—The feed post or comment isn’t approved yet and therefore isn’t published or visible.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Published</samp>—The feed post or comment is approved and visible.
                  </li>
                </ul>
                <p class="p" id="draftStatusLimit"><a name="draftStatusLimit"><!-- --></a>Posts that have a status of <samp class="codeph apex_code">PendingReview</samp> or <samp class="codeph apex_code">Published</samp>
                  can’t be changed to a status of <samp class="codeph apex_code">Draft</samp> and
                  vice versa. Only admins can change the status of a post or comment to or from
                  <samp class="codeph nolang">Isolated</samp> status.
                </p>
              </td>

              <td class="entry" headers="d733945e56" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d733945e47 d733945e59" data-title="Property">37.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.FeedElementCapabilitiesInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_feed_element_capabilities.htm "A container for all capabilities that can be included when creating a feed element.")