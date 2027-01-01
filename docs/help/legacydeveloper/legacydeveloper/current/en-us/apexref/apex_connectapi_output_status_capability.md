---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ec78bcae16ae24620c71073ce4badf09307d96e5f3a4f7083456148e5ed95012
title: ConnectApi.StatusCapability
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_status_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_status_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9db07c8d8437b8b86e68aa47b4ac60cd99b76690b273504108cca7f34e8017a8
description: If a feed post or comment has this capability, it has a status that determines its visibility.
---
# ConnectApi.StatusCapability

If a feed post or comment has this capability, it has a status that determines its visibility.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capability.htm "A feed element capability, which defines the characteristics of a feed element.").

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1231499e47">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1231499e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1231499e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1231499e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1231499e47" data-title="Property Name"><samp class="codeph apex_code">feedEntityStatus</samp></td>

              <td class="entry" headers="d1231499e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#FeedEntityStatusEnum"><samp class="codeph apex_code">ConnectApi.​FeedEntityStatus</samp></a></td>

              <td class="entry" headers="d1231499e53" data-title="Description">Status of the feed post or comment. Values are:<ul class="ul bulletList">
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
              </td>

              <td class="entry" headers="d1231499e56" data-title="Available Version">37.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1231499e47" data-title="Property Name"><samp class="codeph apex_code">isApprovable​ByMe</samp></td>

              <td class="entry" headers="d1231499e50" data-title="Type">Boolean</td>

              <td class="entry" headers="d1231499e53" data-title="Description"><span class="ph" id="isStatusEditableByMe"><a name="isStatusEditableByMe"><!-- --></a>Specifies whether the context user can change the
                  status of the feed post or comment.</span></td>

              <td class="entry" headers="d1231499e56" data-title="Available Version">37.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.CommentCapabilities](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_comment_capabilities.htm "A set of capabilities on a comment.")
- [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capabilities.htm "A container for all capabilities that can be included with a feed element.")