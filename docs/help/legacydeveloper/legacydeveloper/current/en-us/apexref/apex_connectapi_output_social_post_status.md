---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 5929f583e1b5791f191361703dd55c629365054bae649590ac2377aac40e850d
title: ConnectApi.SocialPostStatus
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_social_post_status.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_social_post_status.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: da30d7d572c8bc5106bbffcad382f81084ac7931fa04ba979cfc873b3bb2fd4e
description: The status of a social post.
---
# ConnectApi.SocialPostStatus

The status of a social post.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1228278e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1228278e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1228278e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1228278e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1228278e27" data-title="Property Name"><samp class="codeph apex_code">message</samp></td>
              <td class="entry" headers="d1228278e29" data-title="Type">String</td>
              <td class="entry" headers="d1228278e31" data-title="Description"><span class="ph" id="message"><a name="message"><!-- --></a>Status message.</span></td>
              <td class="entry" headers="d1228278e33" data-title="Available Version">36.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1228278e27" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>
              <td class="entry" headers="d1228278e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#SocialPostStatusTypeEnum"><samp class="codeph apex_code">ConnectApi.​SocialPostStatusType</samp></a></td>
              <td class="entry" headers="d1228278e31" data-title="Description">
                <span class="ph" id="type"><a name="type"><!-- --></a>Status type.</span> Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">ApprovalPending</samp></li>
                  <li class="li"><samp class="codeph apex_code">ApprovalRecalled</samp></li>
                  <li class="li"><samp class="codeph apex_code">ApprovalRejected</samp></li>
                  <li class="li"><samp class="codeph apex_code">Deleted</samp></li>
                  <li class="li"><samp class="codeph apex_code">Failed</samp></li>
                  <li class="li"><samp class="codeph apex_code">Hidden</samp></li>
                  <li class="li"><samp class="codeph apex_code">Pending</samp></li>
                  <li class="li"><samp class="codeph apex_code">Sent</samp></li>
                  <li class="li"><samp class="codeph apex_code">Unknown</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d1228278e33" data-title="Available Version">36.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.SocialPostCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_social_post_capability.htm "If a feed element has this capability, it can interact with a social post on a social network.")