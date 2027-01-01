---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1d377df37a1a4cbcf8f81dcebfb57979b3ad147160953d3f367a68c440d3317a
title: ConnectApi.GroupMembershipRequest
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_group_membership_request.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_group_membership_request.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1060efbaf49ec224b998a30edaf7066ffb8cd5643934bb987d1ba21b9b3fe555
description: Request to become a group member.
---
# ConnectApi.GroupMembershipRequest

Request to become a group member.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1019675e47">Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1019675e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1019675e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1019675e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1019675e47" data-title="Name"><samp class="codeph apex_code">createdDate</samp></td>

              <td class="entry" headers="d1019675e50" data-title="Type">Datetime</td>

              <td class="entry" headers="d1019675e53" data-title="Description">ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z.</td>

              <td class="entry" headers="d1019675e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1019675e47" data-title="Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d1019675e50" data-title="Type">String</td>

              <td class="entry" headers="d1019675e53" data-title="Description">ID for the group membership request object.</td>

              <td class="entry" headers="d1019675e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1019675e47" data-title="Name"><samp class="codeph apex_code">lastUpdateDate</samp></td>

              <td class="entry" headers="d1019675e50" data-title="Type">Datetime</td>

              <td class="entry" headers="d1019675e53" data-title="Description">ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z.</td>

              <td class="entry" headers="d1019675e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1019675e47" data-title="Name"><samp class="codeph apex_code">requestedGroup</samp></td>

              <td class="entry" headers="d1019675e50" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_reference.htm" title="Reference to a record.">ConnectApi.​​Reference</a></samp></td>

              <td class="entry" headers="d1019675e53" data-title="Description">Information about the group the context user is requesting to join.</td>

              <td class="entry" headers="d1019675e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1019675e47" data-title="Name"><samp class="codeph apex_code">responseMessage</samp></td>

              <td class="entry" headers="d1019675e50" data-title="Type">String</td>

              <td class="entry" headers="d1019675e53" data-title="Description">A message for the user if their membership request is declined. The value of this
                property is used only when the value of the <samp class="codeph nolang">status</samp>
                property is <samp class="codeph nolang">Declined</samp>.<p class="p">The maximum length is 756
                  characters.</p>
              </td>

              <td class="entry" headers="d1019675e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1019675e47" data-title="Name"><samp class="codeph apex_code">status</samp></td>

              <td class="entry" headers="d1019675e50" data-title="Type">
                <samp class="codeph apex_code">ConnectApi.​GroupMembership​RequestStatus</samp>
                Enum
              </td>

              <td class="entry" headers="d1019675e53" data-title="Description">Status of a request to join a private group. Values
                are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Accepted</samp></li>
                  <li class="li"><samp class="codeph nolang">Declined</samp></li>
                  <li class="li"><samp class="codeph nolang">Pending</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d1019675e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1019675e47" data-title="Name"><samp class="codeph apex_code">url</samp></td>

              <td class="entry" headers="d1019675e50" data-title="Type">String</td>

              <td class="entry" headers="d1019675e53" data-title="Description">URL of the group membership request object.</td>

              <td class="entry" headers="d1019675e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1019675e47" data-title="Name"><samp class="codeph apex_code">user</samp></td>

              <td class="entry" headers="d1019675e50" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_summary.htm" title="User summary.">ConnectApi.​User​Summary</a></samp></td>

              <td class="entry" headers="d1019675e53" data-title="Description">Information about the user requesting membership in a group.</td>

              <td class="entry" headers="d1019675e56" data-title="Available Version">28.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.GroupMembershipRequests](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_group_membership_requests.htm "Requests to become group members.")