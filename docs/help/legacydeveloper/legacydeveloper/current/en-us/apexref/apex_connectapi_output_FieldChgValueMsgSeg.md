---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c124fd041071d076054aee20b34b2643a12463db1b7d609edfd799e1cb6b8f22
title: ConnectApi.FieldChangeValueSegment
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_FieldChgValueMsgSeg.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_FieldChgValueMsgSeg.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe1b670913e2af3574cdc1163727ae5aa19e9a5bc4ad8c98f3d771362f2a24c0
description: Field change value segment.
---
# ConnectApi.FieldChangeValueSegment

Field change value segment.

Subclass of [ConnectApi.MessageSegment](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_msg_seg.htm "Message segment.").

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d760640e57">Name</th>

              <th class="featureTableHeader vertical-align-top " id="d760640e60">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d760640e63">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d760640e66">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d760640e57" data-title="Name"><samp class="codeph apex_code">valueType</samp></td>

              <td class="entry" headers="d760640e60" data-title="Type"><samp class="codeph apex_code"><samp class="codeph apex_code">ConnectApi.​FieldChange​ValueType</samp>
                  Enum</samp></td>

              <td class="entry" headers="d760640e63" data-title="Description">Value type of a field change.<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">NewValue</samp>—A new value
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">OldValue</samp>—An old value
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d760640e66" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d760640e57" data-title="Name"><samp class="codeph apex_code">url</samp></td>

              <td class="entry" headers="d760640e60" data-title="Type">String</td>

              <td class="entry" headers="d760640e63" data-title="Description">URL value if the field change is to a URL field (such as a web address)</td>

              <td class="entry" headers="d760640e66" data-title="Available Version">28.0</td>

            </tr>

          </tbody>

        </table>