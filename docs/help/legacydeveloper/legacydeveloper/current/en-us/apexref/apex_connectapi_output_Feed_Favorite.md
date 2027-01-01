---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c9c3b5673655320cf3ee0d5bdbfe444efe1deebb14c5ac257528b44e4fd4326a
title: ConnectApi.FeedFavorite
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_Feed_Favorite.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_Feed_Favorite.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: daab79126e47f4ce8169cb5309399f71e3f1566de5ebfb036b8722a0bbf3660b
description: Feed favorite.
---
# ConnectApi.FeedFavorite

Feed favorite.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d753395e47">Name</th>

              <th class="featureTableHeader vertical-align-top " id="d753395e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d753395e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d753395e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d753395e47" data-title="Name"><samp class="codeph apex_code">community</samp></td>

              <td class="entry" headers="d753395e50" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_reference.htm" title="Reference to a record.">ConnectApi.​​Reference</a></samp></td>

              <td class="entry" headers="d753395e53" data-title="Description">Information about the Experience Cloud site that contains the favorite.</td>

              <td class="entry" headers="d753395e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d753395e47" data-title="Name"><samp class="codeph apex_code">createdBy</samp></td>

              <td class="entry" headers="d753395e50" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_summary.htm" title="User summary.">ConnectApi.​User​Summary</a></samp></td>

              <td class="entry" headers="d753395e53" data-title="Description">Favorite’s creator.</td>

              <td class="entry" headers="d753395e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d753395e47" data-title="Name"><samp class="codeph apex_code">feedUrl</samp></td>

              <td class="entry" headers="d753395e50" data-title="Type">String</td>

              <td class="entry" headers="d753395e53" data-title="Description">Connect REST API URL identifying the feed item for this favorite.</td>

              <td class="entry" headers="d753395e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d753395e47" data-title="Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d753395e50" data-title="Type">String</td>

              <td class="entry" headers="d753395e53" data-title="Description">Favorite’s 18–character ID.</td>

              <td class="entry" headers="d753395e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d753395e47" data-title="Name"><samp class="codeph apex_code">lastViewDate</samp></td>

              <td class="entry" headers="d753395e50" data-title="Type">Datetime</td>

              <td class="entry" headers="d753395e53" data-title="Description">ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z.</td>

              <td class="entry" headers="d753395e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d753395e47" data-title="Name"><samp class="codeph apex_code">name</samp></td>

              <td class="entry" headers="d753395e50" data-title="Type">String</td>

              <td class="entry" headers="d753395e53" data-title="Description">Favorite’s name.</td>

              <td class="entry" headers="d753395e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d753395e47" data-title="Name"><samp class="codeph apex_code">searchText</samp></td>

              <td class="entry" headers="d753395e50" data-title="Type">String</td>

              <td class="entry" headers="d753395e53" data-title="Description">If the favorite is from a search, contains the search text, otherwise, an empty
                string.</td>

              <td class="entry" headers="d753395e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d753395e47" data-title="Name"><samp class="codeph apex_code">target</samp></td>

              <td class="entry" headers="d753395e50" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_reference.htm" title="Reference to a record.">ConnectApi.​​Reference</a></samp></td>

              <td class="entry" headers="d753395e53" data-title="Description">A reference to the topic if applicable, <samp class="codeph apex_code"><span class="keyword">null</span></samp>
                otherwise.</td>

              <td class="entry" headers="d753395e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d753395e47" data-title="Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d753395e50" data-title="Type">
                <samp class="codeph apex_code">ConnectApi.​FeedFavorite​Type</samp>
                Enum
              </td>

              <td class="entry" headers="d753395e53" data-title="Description">An empty string or one of the following values:<a name="FeedFav_Enum_defn"><!-- --></a>
                <ul class="ul bulletList" id="FeedFav_Enum_defn">
                  <li class="li"><samp class="codeph apex_code">ListView</samp></li>

                  <li class="li"><samp class="codeph apex_code">Search</samp></li>

                  <li class="li"><samp class="codeph apex_code">Topic</samp></li>

                </ul>
              </td>

              <td class="entry" headers="d753395e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d753395e47" data-title="Name"><samp class="codeph apex_code">url</samp></td>

              <td class="entry" headers="d753395e50" data-title="Type">String</td>

              <td class="entry" headers="d753395e53" data-title="Description">Connect REST API URL to this favorite.</td>

              <td class="entry" headers="d753395e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d753395e47" data-title="Name"><samp class="codeph apex_code">user</samp></td>

              <td class="entry" headers="d753395e50" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_summary.htm" title="User summary.">ConnectApi.​User​Summary</a></samp></td>

              <td class="entry" headers="d753395e53" data-title="Description">Information about the user who saved this favorite.</td>

              <td class="entry" headers="d753395e56" data-title="Available Version">28.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.FeedDirectory](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_Feed_directory.htm "Directory of feeds and favorites.")
- [ConnectApi.FeedFavorites](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_Feed_Favorites.htm "Feed favorites.")