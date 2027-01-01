---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 60de5b76bfcd0958e10e8518328dd0f6660c738c96685e4cc1d89dc3a282200e
title: ConnectApi.CommerceSearchIndex
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_commerce_search_index_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_commerce_search_index_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb7e12e10c0208e56823f7266b2f87a24fd540d04b41e18e2e5cdc167a08028e
description: Index information.
---
# ConnectApi.CommerceSearchIndex

Index information.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d904027e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d904027e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d904027e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d904027e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d904027e27" data-title="Property Name"><samp class="codeph apex_code">completionDate</samp></td>
              <td class="entry" headers="d904027e29" data-title="Type">Datetime</td>
              <td class="entry" headers="d904027e31" data-title="Description">Completion date and time of the index.</td>
              <td class="entry" headers="d904027e33" data-title="Available Version">52.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d904027e27" data-title="Property Name"><samp class="codeph apex_code">createdDate</samp></td>
              <td class="entry" headers="d904027e29" data-title="Type">Datetime</td>
              <td class="entry" headers="d904027e31" data-title="Description">Creation date of the index.</td>
              <td class="entry" headers="d904027e33" data-title="Available Version">52.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d904027e27" data-title="Property Name"><samp class="codeph apex_code">creationType</samp></td>
              <td class="entry" headers="d904027e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CommerceSearchIndexCreationTypeEnum"><samp class="codeph apex_code">ConnectApi.​CommerceSearch​IndexCreationType</samp></a></td>
              <td class="entry" headers="d904027e31" data-title="Description">Creation type of the index.
                Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Manual</samp></li>
                  <li class="li"><samp class="codeph nolang">Scheduled</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d904027e33" data-title="Available Version">52.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d904027e27" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>
              <td class="entry" headers="d904027e29" data-title="Type">String</td>
              <td class="entry" headers="d904027e31" data-title="Description">ID of the index.</td>
              <td class="entry" headers="d904027e33" data-title="Available Version">52.0</td>
            </tr>

            <tr>
              <td class="entry" headers="d904027e27" data-title="Property Name"><samp class="codeph nolang">indexBuildType</samp></td>

              <td class="entry" headers="d904027e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CommerceSearchIndexBuildTypeEnum"><samp class="codeph apex_code">ConnectApi.​CommerceSearch​IndexBuildType</samp></a></td>

              <td class="entry" headers="d904027e31" data-title="Description">Build type of the index. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Full</samp></li>
                  <li class="li"><samp class="codeph nolang">Incremental</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d904027e33" data-title="Available Version">57.0</td>

            </tr>
            <tr>
              <td class="entry" headers="d904027e27" data-title="Property Name"><samp class="codeph apex_code">indexStatus</samp></td>
              <td class="entry" headers="d904027e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CommerceSearchIndexStatusEnum"><samp class="codeph apex_code">ConnectApi.​CommerceSearch​IndexStatus</samp></a></td>
              <td class="entry" headers="d904027e31" data-title="Description">Status of the index.
                Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Completed</samp></li>
                  <li class="li"><samp class="codeph nolang">Failed</samp></li>
                  <li class="li"><samp class="codeph nolang">InProgress</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d904027e33" data-title="Available Version">52.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d904027e27" data-title="Property Name"><samp class="codeph apex_code">indexUsage</samp></td>
              <td class="entry" headers="d904027e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CommerceSearchIndexUsageEnum"><samp class="codeph apex_code">ConnectApi.​CommerceSearch​IndexUsage</samp></a></td>
              <td class="entry" headers="d904027e31" data-title="Description">Usage of the index.
                Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Live</samp></li>
                  <li class="li"><samp class="codeph nolang">OutOfUse</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d904027e33" data-title="Available Version">52.0</td>
            </tr>

            <tr>
              <td class="entry" headers="d904027e27" data-title="Property Name"><samp class="codeph nolang">isIncrementable</samp></td>

              <td class="entry" headers="d904027e29" data-title="Type">Boolean</td>

              <td class="entry" headers="d904027e31" data-title="Description">Specifies whether the index allows incremental indexing (<samp class="codeph nolang">true</samp>) or not (<samp class="codeph nolang">false</samp>).</td>

              <td class="entry" headers="d904027e33" data-title="Available Version">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d904027e27" data-title="Property Name"><samp class="codeph nolang">lastCatalogSnapshotTime</samp></td>

              <td class="entry" headers="d904027e29" data-title="Type">Datetime</td>

              <td class="entry" headers="d904027e31" data-title="Description">Catalog snapshot time of the index.</td>

              <td class="entry" headers="d904027e33" data-title="Available Version">57.0</td>

            </tr>
            <tr>
              <td class="entry" headers="d904027e27" data-title="Property Name"><samp class="codeph apex_code">message</samp></td>
              <td class="entry" headers="d904027e29" data-title="Type">String</td>
              <td class="entry" headers="d904027e31" data-title="Description">Detailed message for the index status.</td>
              <td class="entry" headers="d904027e33" data-title="Available Version">52.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.CommerceSearchIndexCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_commerce_search_index_collection_output.htm "Collection of indexes.")