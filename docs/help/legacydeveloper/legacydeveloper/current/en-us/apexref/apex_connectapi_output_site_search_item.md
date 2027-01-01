---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b3f5ff5f8980e36695761b6efc5f5cce686ab86d6989a54a7678354c72d428a5
title: ConnectApi.SiteSearchItem
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_site_search_item.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_site_search_item.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21e5e9ba601f09e425e1db27f63b3e2a7827dd67a0d3c9a8df97347852a46e2c
description: Site search result item.
---
# ConnectApi.SiteSearchItem

Site search result item.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1222383e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1222383e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1222383e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1222383e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1222383e27" data-title="Property Name"><samp class="codeph apex_code">contentReference</samp></td>
              <td class="entry" headers="d1222383e29" data-title="Type">String</td>
              <td class="entry" headers="d1222383e31" data-title="Description"><span class="ph" id="contentReference"><a name="contentReference"><!-- --></a>Content reference field, which is the route developer name for a
                  site page or a content key for a content detail page.</span></td>
              <td class="entry" headers="d1222383e33" data-title="Available Version">54.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1222383e27" data-title="Property Name"><samp class="codeph apex_code">contentType​DeveloperName</samp></td>
              <td class="entry" headers="d1222383e29" data-title="Type">String</td>
              <td class="entry" headers="d1222383e31" data-title="Description"><span class="ph" id="contentTypeDeveloperName"><a name="contentTypeDeveloperName"><!-- --></a>Developer name of the content type of the site search
                  result item.</span></td>
              <td class="entry" headers="d1222383e33" data-title="Available Version">54.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1222383e27" data-title="Property Name"><samp class="codeph apex_code">highlightedSnippet</samp></td>
              <td class="entry" headers="d1222383e29" data-title="Type">String</td>
              <td class="entry" headers="d1222383e31" data-title="Description"><span class="ph" id="highlightedSnippet"><a name="highlightedSnippet"><!-- --></a>Text snippet that contains the query term.</span></td>
              <td class="entry" headers="d1222383e33" data-title="Available Version">54.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1222383e27" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>
              <td class="entry" headers="d1222383e29" data-title="Type">String</td>
              <td class="entry" headers="d1222383e31" data-title="Description"><span class="ph" id="id"><a name="id"><!-- --></a>ID of the site search result item.</span></td>
              <td class="entry" headers="d1222383e33" data-title="Available Version">54.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1222383e27" data-title="Property Name"><samp class="codeph apex_code">pageType</samp></td>
              <td class="entry" headers="d1222383e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#SitesPageTypeEnum"><samp class="codeph apex_code">ConnectApi.​SitesPageType</samp></a></td>
              <td class="entry" headers="d1222383e31" data-title="Description">Type of site search result item. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">ContentPage</samp></li>
                  <li class="li"><samp class="codeph apex_code">SitePage</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d1222383e33" data-title="Available Version">54.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1222383e27" data-title="Property Name"><samp class="codeph apex_code">title</samp></td>
              <td class="entry" headers="d1222383e29" data-title="Type">String</td>
              <td class="entry" headers="d1222383e31" data-title="Description"><span class="ph" id="title"><a name="title"><!-- --></a>Title of the site search result item.</span></td>
              <td class="entry" headers="d1222383e33" data-title="Available Version">54.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.SiteSearchResult](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_site_search_result.htm "Site search result.")