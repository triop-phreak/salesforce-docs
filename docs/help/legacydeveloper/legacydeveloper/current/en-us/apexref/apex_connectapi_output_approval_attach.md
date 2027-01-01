---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 365afbb07cfbeb8b09c31bfb8738eefe8bb665e06cf1d2db949bef4846de417b
title: ConnectApi.ApprovalAttachment
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_approval_attach.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_approval_attach.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f8b8ca3fe13cf8962a58aebd6ca7819e22c049386f093e523c3eabf860828dd
description: Attach an approval to a feed item.
---
# ConnectApi.ApprovalAttachment

Attach an approval to a feed item.

![Important](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note_important.png)

#### Important

This class isn’t available in version 32.0 and later. In version 32.0 and later, [ConnectApi.ApprovalCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_approval_capability.htm#apex_connectapi_output_approval_capability "If a feed element has this capability, it includes information about an approval.") is used.

Subclass of [ConnectApi.FeedItemAttachment](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_item_attachment.htm "Feed item attachment.").

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d806414e68">Name </th>

              <th class="featureTableHeader vertical-align-top " id="d806414e71">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d806414e74">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d806414e77">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d806414e68" data-title="Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d806414e71" data-title="Type">String</td>

              <td class="entry" headers="d806414e74" data-title="Description">A work item ID.</td>

              <td class="entry" headers="d806414e77" data-title="Available Version">28.0–31.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d806414e68" data-title="Name"><samp class="codeph apex_code">postTemplateFields</samp></td>

              <td class="entry" headers="d806414e71" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_approval_post.htm#apex_connectapi_output_approval_post" title="Approval post template field."><samp class="codeph apex_code">ConnectApi.ApprovalPostTemplateField</samp></a>&gt;
              </td>

              <td class="entry" headers="d806414e74" data-title="Description">Collection of approval post template fields</td>

              <td class="entry" headers="d806414e77" data-title="Available Version">28.0–31.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d806414e68" data-title="Name"><samp class="codeph apex_code">process​InstanceStepId</samp></td>

              <td class="entry" headers="d806414e71" data-title="Type">String</td>

              <td class="entry" headers="d806414e74" data-title="Description">An approval step ID.</td>

              <td class="entry" headers="d806414e77" data-title="Available Version">30.0–31.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d806414e68" data-title="Name"><samp class="codeph apex_code">status</samp></td>

              <td class="entry" headers="d806414e71" data-title="Type">
                <samp class="codeph apex_code">ConnectApi.​WorkflowProcess​Status</samp>
                Enum
              </td>

              <td class="entry" headers="d806414e74" data-title="Description">Status of a workflow process.<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Approved</samp></li>
                  <li class="li"><samp class="codeph apex_code">Fault</samp></li>
                  <li class="li"><samp class="codeph apex_code">Held</samp></li>
                  <li class="li"><samp class="codeph apex_code">NoResponse</samp></li>
                  <li class="li"><samp class="codeph apex_code">Pending</samp></li>
                  <li class="li"><samp class="codeph apex_code">Reassigned</samp></li>
                  <li class="li"><samp class="codeph apex_code">Rejected</samp></li>
                  <li class="li"><samp class="codeph apex_code">Removed</samp></li>
                  <li class="li"><samp class="codeph apex_code">Started</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d806414e77" data-title="Available Version">28.0–31.0</td>

            </tr>

          </tbody>

        </table>