---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1e19393cbc9ab4391f126c17365f5f41d68c230bbf08cd78642c18232ed5d9ec
title: ConnectApi.CommerceSearchIndexLog
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_commerce_search_index_log.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_commerce_search_index_log.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: eca94a41e2925f0f02230d16c331ed493478879ec46b357e210cbc1035cd67a5
description: Search index log information.
---
# ConnectApi.CommerceSearchIndexLog

Search index log information.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d902917e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d902917e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d902917e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d902917e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d902917e27" data-title="Property Name"><samp class="codeph nolang">catalog​SnapshotTime</samp></td>
              <td class="entry" headers="d902917e29" data-title="Type">Datetime</td>
              <td class="entry" headers="d902917e31" data-title="Description"><span class="ph" id="catalogSnapshotTime"><a name="catalogSnapshotTime"><!-- --></a>Catalog snapshot time of the index build.</span></td>
              <td class="entry" headers="d902917e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d902917e27" data-title="Property Name"><samp class="codeph apex_code">completionDate</samp></td>
              <td class="entry" headers="d902917e29" data-title="Type">Datetime</td>
              <td class="entry" headers="d902917e31" data-title="Description"><span class="ph" id="completionDate"><a name="completionDate"><!-- --></a>Completion date of the index build.</span></td>
              <td class="entry" headers="d902917e33" data-title="Available Version">57.0</td>
            </tr>

            <tr>
              <td class="entry" headers="d902917e27" data-title="Property Name"><samp class="codeph nolang">createdById</samp></td>

              <td class="entry" headers="d902917e29" data-title="Type">String</td>

              <td class="entry" headers="d902917e31" data-title="Description"><span class="ph" id="createdById"><a name="createdById"><!-- --></a>ID of the user who initiated the index build.</span></td>

              <td class="entry" headers="d902917e33" data-title="Available Version">57.0</td>

            </tr>
            <tr>
              <td class="entry" headers="d902917e27" data-title="Property Name"><samp class="codeph nolang">index​BuildStatus</samp></td>
              <td class="entry" headers="d902917e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CommerceSearchIndexStatusEnum"><samp class="codeph apex_code">ConnectApi.​CommerceSearch​IndexStatus</samp></a></td>
              <td class="entry" headers="d902917e31" data-title="Description">Status of the index.
                Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Completed</samp></li>
                  <li class="li"><samp class="codeph nolang">Failed</samp></li>
                  <li class="li"><samp class="codeph nolang">InProgress</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d902917e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d902917e27" data-title="Property Name"><samp class="codeph apex_code">indexBuildType</samp></td>
              <td class="entry" headers="d902917e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CommerceSearchIndexBuildTypeEnum"><samp class="codeph apex_code">ConnectApi.​CommerceSearch​IndexBuildType</samp></a></td>
              <td class="entry" headers="d902917e31" data-title="Description">Build type of the index.
                Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Full</samp></li>
                  <li class="li"><samp class="codeph nolang">Incremental</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d902917e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d902917e27" data-title="Property Name"><samp class="codeph apex_code">indexId</samp></td>
              <td class="entry" headers="d902917e29" data-title="Type">String</td>
              <td class="entry" headers="d902917e31" data-title="Description"><span class="ph" id="indexId"><a name="indexId"><!-- --></a>ID of the index build.</span></td>
              <td class="entry" headers="d902917e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d902917e27" data-title="Property Name"><samp class="codeph apex_code">message</samp></td>
              <td class="entry" headers="d902917e29" data-title="Type">String</td>
              <td class="entry" headers="d902917e31" data-title="Description"><span class="ph" id="message"><a name="message"><!-- --></a>Detailed message for the index build status.</span></td>
              <td class="entry" headers="d902917e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d902917e27" data-title="Property Name"><samp class="codeph nolang">number​OfProducts</samp></td>
              <td class="entry" headers="d902917e29" data-title="Type">Integer</td>
              <td class="entry" headers="d902917e31" data-title="Description"><span class="ph" id="numberOfProducts"><a name="numberOfProducts"><!-- --></a>Number of new or changed products in the index build.</span></td>
              <td class="entry" headers="d902917e33" data-title="Available Version">57.0</td>
            </tr>
          </tbody>
        </table>