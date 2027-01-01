---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 7e01a6b829049ea78bb21d82fcf21b85de99f6dce12672781f91ddcc8cbb834e
title: ConnectApi.DatacloudContacts
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_datacloud_contact_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_datacloud_contact_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: db59967d4d5e6c6f5a73761e311cf49c0c57fbff00fdbb78e60abbdb460c0f1b
description: Lists all contacts that were purchased in the specific order, page URLs, and the number of contacts in the order.
---
# ConnectApi.DatacloudContacts

Lists all contacts that were purchased in the specific order, page URLs, and the number of contacts in the order.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d940459e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d940459e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d940459e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d940459e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d940459e27" data-title="Property Name"><samp class="codeph apex_code">contacts</samp></td>
              <td class="entry" headers="d940459e29" data-title="Type">
                <p class="p"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_datacloud_contact.htm" title="Information about a Data.com contact.">ConnectApi.DatacloudContact</a></samp>&gt;</p>

              </td>
              <td class="entry" headers="d940459e31" data-title="Description">
                <span class="ph" id="contacts"><a name="contacts"><!-- --></a>A detailed list of purchased contacts.</span>
              </td>
              <td class="entry" headers="d940459e33" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d940459e27" data-title="Property Name"><samp class="codeph apex_code">currentPageUrl</samp></td>
              <td class="entry" headers="d940459e29" data-title="Type">String</td>
              <td class="entry" headers="d940459e31" data-title="Description"><span class="ph" id="currentPageUrl"><a name="currentPageUrl"><!-- --></a>URL to the current page of contacts.</span></td>
              <td class="entry" headers="d940459e33" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d940459e27" data-title="Property Name"><samp class="codeph apex_code">nextPageUrl</samp></td>
              <td class="entry" headers="d940459e29" data-title="Type">String</td>
              <td class="entry" headers="d940459e31" data-title="Description">Connect REST API URL identifying the next page, or <samp class="codeph apex_code"><span class="keyword">null</span></samp> if there isn’t a next page.</td>
              <td class="entry" headers="d940459e33" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d940459e27" data-title="Property Name"><samp class="codeph apex_code">previousPageUrl</samp></td>
              <td class="entry" headers="d940459e29" data-title="Type">String</td>
              <td class="entry" headers="d940459e31" data-title="Description"><span class="ph" id="previousPageUrl"><a name="previousPageUrl"><!-- --></a>URL to the previous page of contacts. This value is null if there is
                  no previous page.</span></td>
              <td class="entry" headers="d940459e33" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d940459e27" data-title="Property Name"><samp class="codeph apex_code">total</samp></td>
              <td class="entry" headers="d940459e29" data-title="Type">Integer</td>
              <td class="entry" headers="d940459e31" data-title="Description"><span class="ph" id="total"><a name="total"><!-- --></a>Number of contacts that are associated with this order. Can be greater than
                  the number of contacts that are shown on a single page.</span></td>
              <td class="entry" headers="d940459e33" data-title="Available Version">32.0</td>
            </tr>
          </tbody>
        </table>