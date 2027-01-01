---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 971a68a85ecf3d6d89c952dfc8d161a4db11f08d08e41fc9de0189342cab1b14
title: ConnectApi.CdpSegmentInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_cdp_segment.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_segment.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7cdd7cf872328dd83cfae2de25f0081815b1a7d4f423e0239b23e0a62ccac238
description: Segment input.
---
# ConnectApi.CdpSegmentInput

Segment input.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d593562e28">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d593562e31">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d593562e34">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d593562e37">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d593562e40">Available Version</th>

            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d593562e28 d593562e40" data-title="Property"><samp class="codeph apex_code">additionalMetadata</samp></td>

              <td class="entry" headers="d593562e31" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map" title="Contains methods for the Map collection type.">Map</a>&lt;String, String&gt;
              </td>

              <td class="entry" headers="d593562e34" data-title="Description"><span class="ph" id="additionalMetadata"><a name="additionalMetadata"><!-- --></a>Map of additional metadata.</span></td>

              <td class="entry" headers="d593562e37" data-title="Required or Optional">Optional for creating a segment<p class="p">Not supported for updating a
                  segment</p>
              </td>

              <td class="entry" headers="d593562e28 d593562e40" data-title="Property">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d593562e28 d593562e40" data-title="Property"><samp class="codeph apex_code">dataSpace</samp></td>

              <td class="entry" headers="d593562e31" data-title="Type">String</td>

              <td class="entry" headers="d593562e34" data-title="Description"><span class="ph" id="dataSpace"><a name="dataSpace"><!-- --></a>Segment dataspace. In API version 59.0 and later, this
                  property is not available. Use the <samp class="codeph nolang">dataspace</samp>
                  request parameter instead.</span></td>

              <td class="entry" headers="d593562e37" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d593562e28 d593562e40" data-title="Property">57.0–58.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d593562e28 d593562e40" data-title="Property"><samp class="codeph apex_code">description</samp></td>

              <td class="entry" headers="d593562e31" data-title="Type">String</td>

              <td class="entry" headers="d593562e34" data-title="Description"><span class="ph" id="description"><a name="description"><!-- --></a>Segment description.</span></td>

              <td class="entry" headers="d593562e37" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d593562e28 d593562e40" data-title="Property">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d593562e28 d593562e40" data-title="Property"><samp class="codeph apex_code">developerName</samp></td>

              <td class="entry" headers="d593562e31" data-title="Type">String</td>

              <td class="entry" headers="d593562e34" data-title="Description"><span class="ph" id="developerName"><a name="developerName"><!-- --></a>Segment developer name.</span></td>

              <td class="entry" headers="d593562e37" data-title="Required or Optional">Required for creating a segment<p class="p">Not supported for updating a
                  segment</p>
              </td>

              <td class="entry" headers="d593562e28 d593562e40" data-title="Property">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d593562e28 d593562e40" data-title="Property"><samp class="codeph apex_code">displayName</samp></td>

              <td class="entry" headers="d593562e31" data-title="Type">String</td>

              <td class="entry" headers="d593562e34" data-title="Description"><span class="ph" id="displayName"><a name="displayName"><!-- --></a>Segment display name.</span></td>

              <td class="entry" headers="d593562e37" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d593562e28 d593562e40" data-title="Property">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d593562e28 d593562e40" data-title="Property"><samp class="codeph apex_code">includeDbt</samp></td>

              <td class="entry" headers="d593562e31" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_segment_dbt.htm" title="Segment dbt input."><samp class="codeph apex_code">ConnectApi.​CdpSegment​DbtInput</samp></a></td>

              <td class="entry" headers="d593562e34" data-title="Description"><span class="ph" id="includeDbt"><a name="includeDbt"><!-- --></a>Segment data build tool.</span></td>

              <td class="entry" headers="d593562e37" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d593562e28 d593562e40" data-title="Property">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d593562e28 d593562e40" data-title="Property"><samp class="codeph apex_code">publishSchedule</samp></td>

              <td class="entry" headers="d593562e31" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#PublishScheduleEnum"><samp class="codeph nolang">ConnectApi.​PublishSchedule</samp></a></td>

              <td class="entry" headers="d593562e34" data-title="Description">Publish refresh schedule.
                Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">One</samp>—Refreshes every hour. Used to rapidly publish UI and DBT-based segments.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Four</samp>—Refreshes every four hours. Used to rapidly publish UI and DBT-based segments.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Twelve</samp>—Refreshes every twelve hours.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">TwentyFour</samp>—Refreshes every twenty-four hours.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d593562e37" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d593562e28 d593562e40" data-title="Property">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d593562e28 d593562e40" data-title="Property"><samp class="codeph apex_code">publishSchedule​EndDate</samp></td>

              <td class="entry" headers="d593562e31" data-title="Type">String</td>

              <td class="entry" headers="d593562e34" data-title="Description"><span class="ph" id="publishScheduleEndDate"><a name="publishScheduleEndDate"><!-- --></a>Date indicating the end of the publish
                  schedule.</span></td>

              <td class="entry" headers="d593562e37" data-title="Required or Optional">Optional if <samp class="codeph nolang">publishSchedule</samp> isn’t
                specified</td>

              <td class="entry" headers="d593562e28 d593562e40" data-title="Property">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d593562e28 d593562e40" data-title="Property"><samp class="codeph apex_code">publishSchedule​StartDateTime</samp></td>

              <td class="entry" headers="d593562e31" data-title="Type">String</td>

              <td class="entry" headers="d593562e34" data-title="Description"><span class="ph" id="publishScheduleStartDateTime"><a name="publishScheduleStartDateTime"><!-- --></a>Datetime indicating the start of the
                  publish schedule.</span></td>

              <td class="entry" headers="d593562e37" data-title="Required or Optional">Optional if <samp class="codeph nolang">publishSchedule</samp> isn’t
                specified</td>

              <td class="entry" headers="d593562e28 d593562e40" data-title="Property">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d593562e28 d593562e40" data-title="Property"><samp class="codeph apex_code">segmentOnApiName</samp></td>

              <td class="entry" headers="d593562e31" data-title="Type">String</td>

              <td class="entry" headers="d593562e34" data-title="Description"><span class="ph" id="segmentOnApiName"><a name="segmentOnApiName"><!-- --></a>API name of the SegmentOn entity.</span></td>

              <td class="entry" headers="d593562e37" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d593562e28 d593562e40" data-title="Property">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d593562e28 d593562e40" data-title="Property"><samp class="codeph apex_code">segmentType</samp></td>

              <td class="entry" headers="d593562e31" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#SegmentTypeEnum"><samp class="codeph apex_code">ConnectApi.​SegmentType</samp></a></td>

              <td class="entry" headers="d593562e34" data-title="Description">Type of segment.
                Value is:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Dbt</samp>—Data build tool
                  </li>
                </ul>
                <span class="ph" id="segmentTypeChange"><a name="segmentTypeChange"><!-- --></a>After a segment is created, the segment type can’t be
                  changed.</span>
              </td>

              <td class="entry" headers="d593562e37" data-title="Required or Optional">Required for creating a segment<p class="p">Not supported for updating a
                  segment</p>
              </td>

              <td class="entry" headers="d593562e28 d593562e40" data-title="Property">55.0</td>

            </tr>

          </tbody>
        </table>