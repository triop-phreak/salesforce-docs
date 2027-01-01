---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f620885ea051606f22e3474d47d9d4140853f537e928de6248e0c50ec44b56ef
title: ConnectApi.DataSpaceInfoRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_data_space_info.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_data_space_info.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46d31b3aa160d7b5f8ce8227aa53f5cda6e005a83c140b1df1ab9e6f4a088fad
description: Represents a data space.
---
# ConnectApi.DataSpaceInfoRepresentation

Represents a data space.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d935539e46">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d935539e49">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d935539e52">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d935539e55">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d935539e46" data-title="Property Name"><samp class="codeph apex_code">description</samp></td>

              <td class="entry" headers="d935539e49" data-title="Type">String</td>

              <td class="entry" headers="d935539e52" data-title="Description"><span class="ph" id="description"><a name="description"><!-- --></a>Description of the data space.</span></td>

              <td class="entry" headers="d935539e55" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d935539e46" data-title="Property Name"><samp class="codeph apex_code">prefix</samp></td>

              <td class="entry" headers="d935539e49" data-title="Type">String</td>

              <td class="entry" headers="d935539e52" data-title="Description"><span class="ph" id="prefix"><a name="prefix"><!-- --></a>Prefix of the data space.</span></td>

              <td class="entry" headers="d935539e55" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d935539e46" data-title="Property Name"><samp class="codeph apex_code">status</samp></td>

              <td class="entry" headers="d935539e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#DataSpaceStatusEnum"><samp class="codeph apex_code">
                    DataSpaceStatusEnum</samp></a>
              </td>

              <td class="entry" headers="d935539e52" data-title="Description">
                Status of the data space.
                <ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph nolang">Active</samp>—The data space is active.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">Error</samp>—The data space has an error.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">Processing</samp>—The data space is being processed.
                  </li>
                </ul>

              </td>

              <td class="entry" headers="d935539e55" data-title="Available Version">62.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [getDataSpace(idOrName)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpDataSpace_static_methods.htm#apex_ConnectAPI_CdpDataSpace_getDataSpace_1 "Get a data space by ID or API name.")