---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: cbb853b5f7c1da732fc38a2b44d981a9e0d29088219245ef29febcda9f632504
title: ConnectApi.MarkupEndSegment
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_markup_end_message_segment.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_markup_end_message_segment.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: caf0b94a72fd6a22ef347bafcea12cea37a075743e43d4e548acc340c8a2fe5a
description: The end of rich text markup.
---
# ConnectApi.MarkupEndSegment

The end of rich text markup.

Subclass of [ConnectApi.MessageSegment](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_msg_seg.htm "Message segment.").

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1077368e46">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1077368e49">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1077368e52">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1077368e55">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1077368e46" data-title="Property Name"><samp class="codeph apex_code">htmlTag</samp></td>

              <td class="entry" headers="d1077368e49" data-title="Type">String</td>

              <td class="entry" headers="d1077368e52" data-title="Description"><span class="ph" id="htmlTag"><a name="htmlTag"><!-- --></a>The HTML tag for this markup.</span></td>

              <td class="entry" headers="d1077368e55" data-title="Available Version">35.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1077368e46" data-title="Property Name"><samp class="codeph apex_code">markupType</samp></td>

              <td class="entry" headers="d1077368e49" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#MarkupTypeEnum"><samp class="codeph apex_code">ConnectApi.​MarkupType</samp></a></td>

              <td class="entry" headers="d1077368e52" data-title="Description">Type of rich text markup.<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Bold</samp>—Bold tag.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Code</samp>—Code tag.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Hyperlink</samp>—Hyperlink anchor tag.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Italic</samp>—Italic tag.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">ListItem</samp>—List item tag.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">OrderedList</samp>—Ordered list tag.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Paragraph</samp>—Paragraph tag.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Strikethrough</samp>—Strikethrough tag.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Underline</samp>—Underline tag.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">UnorderedList</samp>—Unordered list tag.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d1077368e55" data-title="Available Version">35.0</td>

            </tr>

          </tbody>

        </table>