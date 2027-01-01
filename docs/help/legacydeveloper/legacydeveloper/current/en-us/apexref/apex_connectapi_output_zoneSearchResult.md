---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 19c9cfa463ea3972a48b8d8f967fed31624955389855ef1390d97b6757897d00
title: ConnectApi.ZoneSearchResult
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_zoneSearchResult.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_zoneSearchResult.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91b65f4998d48d2765aa455cb368f74fe3c44b475b64817bad6f3d397e4c8eec
description: Information about a specific zone search result.
---
# ConnectApi.ZoneSearchResult

Information about a specific zone search result.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1270718e47">Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1270718e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1270718e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1270718e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1270718e47" data-title="Name"><samp class="codeph nolang">hasBestAnswer</samp></td>

              <td class="entry" headers="d1270718e50" data-title="Type">Boolean</td>

              <td class="entry" headers="d1270718e53" data-title="Description">Indicates if the search result has a best answer.</td>

              <td class="entry" headers="d1270718e56" data-title="Available Version">29.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1270718e47" data-title="Name"><samp class="codeph nolang">id</samp></td>

              <td class="entry" headers="d1270718e50" data-title="Type">String</td>

              <td class="entry" headers="d1270718e53" data-title="Description">ID of the search result. The search result can be a question or an article.</td>

              <td class="entry" headers="d1270718e56" data-title="Available Version">29.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1270718e47" data-title="Name"><samp class="codeph nolang">title</samp></td>

              <td class="entry" headers="d1270718e50" data-title="Type">String</td>

              <td class="entry" headers="d1270718e53" data-title="Description">Title of the search result.</td>

              <td class="entry" headers="d1270718e56" data-title="Available Version">29.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1270718e47" data-title="Name"><samp class="codeph nolang">type</samp></td>

              <td class="entry" headers="d1270718e50" data-title="Type">
                <samp class="codeph apex_code">ConnectApi.​ZoneSearch​ResultType</samp>
                Enum
              </td>

              <td class="entry" headers="d1270718e53" data-title="Description">Specifies the zone search result type.<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Article</samp>—Search results contain only articles.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Question</samp>—Search results contain only questions.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d1270718e56" data-title="Available Version">29.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1270718e47" data-title="Name"><samp class="codeph nolang">voteCount</samp></td>

              <td class="entry" headers="d1270718e50" data-title="Type">String</td>

              <td class="entry" headers="d1270718e53" data-title="Description">Number of votes given to the search result.</td>

              <td class="entry" headers="d1270718e56" data-title="Available Version">29.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.ZoneSearchPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_zoneSearchPage.htm "Page of zone search results.")