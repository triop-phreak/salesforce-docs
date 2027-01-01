---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 14fedca3979f69cae1719cd8716452c2a8d8e8f829029029e207f6922512a513
title: ConnectApi.Vote
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_vote.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_vote.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b7a2daf4170c0775aef77c393ca703be534d2f3a4def557c1da212c611dffff
description: An upvote or downvote on a feed element or comment.
---
# ConnectApi.Vote

An upvote or downvote on a feed element or comment.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1262213e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1262213e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1262213e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1262213e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1262213e27" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>
              <td class="entry" headers="d1262213e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#UpDownVoteEnum"><samp class="codeph apex_code">ConnectApi.​UpDownVoteValue</samp></a></td>
              <td class="entry" headers="d1262213e31" data-title="Description">Type of vote for a feed element or comment.<a name="upDownValues"><!-- --></a>
                <ul class="ul bulletList" id="upDownValues">
                  <li class="li"><samp class="codeph apex_code">Down</samp></li>

                  <li class="li"><samp class="codeph apex_code">Up</samp></li>

                </ul>
              </td>
              <td class="entry" headers="d1262213e33" data-title="Available Version">42.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1262213e27" data-title="Property Name"><samp class="codeph apex_code">user</samp></td>
              <td class="entry" headers="d1262213e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_summary.htm#apex_connectapi_output_user_summary" title="User summary."><samp class="codeph apex_code">ConnectApi.​UserSummary</samp></a></td>
              <td class="entry" headers="d1262213e31" data-title="Description"><span class="ph" id="user"><a name="user"><!-- --></a>User who voted on the feed element or comment.</span></td>
              <td class="entry" headers="d1262213e33" data-title="Available Version">42.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1262213e27" data-title="Property Name"><samp class="codeph apex_code">votedItem</samp></td>
              <td class="entry" headers="d1262213e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_reference.htm#apex_connectapi_output_reference" title="Reference to a record."><samp class="codeph apex_code">ConnectApi.​Reference</samp></a></td>
              <td class="entry" headers="d1262213e31" data-title="Description"><span class="ph" id="votedItem"><a name="votedItem"><!-- --></a>Reference to the feed element or comment that was voted on.</span></td>
              <td class="entry" headers="d1262213e33" data-title="Available Version">42.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.VotePage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_vote_collection.htm "A page of upvotes or downvotes on a feed element or comment.")