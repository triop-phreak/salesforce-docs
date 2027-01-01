---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4d5f46a062263ccc7d1823dd8503721a9a2ae9721537b22648196f2deca83463
title: ConnectApi.ManagedContentSpaceInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_managed_content_space.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_managed_content_space.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a321c649fab76799907d893ca029e69b55e29176b57f5c2ff3399da1878e733
description: Create a managed content space.
---
# ConnectApi.ManagedContentSpaceInput

Create a managed content space.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d669373e27">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d669373e30">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d669373e33">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d669373e36">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d669373e39">Available Version</th>

            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d669373e27 d669373e39" data-title="Property"><samp class="codeph apex_code">apiName</samp></td>

              <td class="entry" headers="d669373e30" data-title="Type">String</td>

              <td class="entry" headers="d669373e33" data-title="Description"><span class="ph" id="apiName"><a name="apiName"><!-- --></a>API name of the managed content space.</span></td>

              <td class="entry" headers="d669373e36" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d669373e27 d669373e39" data-title="Property">64.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d669373e27 d669373e39" data-title="Property"><samp class="codeph apex_code">defaultLanguage</samp></td>

              <td class="entry" headers="d669373e30" data-title="Type">String</td>

              <td class="entry" headers="d669373e33" data-title="Description"><span class="ph" id="defaultLanguage"><a name="defaultLanguage"><!-- --></a>Default language of the managed content
                  space.</span></td>

              <td class="entry" headers="d669373e36" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d669373e27 d669373e39" data-title="Property">64.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d669373e27 d669373e39" data-title="Property"><samp class="codeph apex_code">description</samp></td>

              <td class="entry" headers="d669373e30" data-title="Type">String</td>

              <td class="entry" headers="d669373e33" data-title="Description"><span class="ph" id="description"><a name="description"><!-- --></a>Description of the managed content space.</span></td>

              <td class="entry" headers="d669373e36" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d669373e27 d669373e39" data-title="Property">64.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d669373e27 d669373e39" data-title="Property"><samp class="codeph apex_code">name</samp></td>

              <td class="entry" headers="d669373e30" data-title="Type">String</td>

              <td class="entry" headers="d669373e33" data-title="Description"><span class="ph" id="name"><a name="name"><!-- --></a>Name of the managed content space.</span></td>

              <td class="entry" headers="d669373e36" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d669373e27 d669373e39" data-title="Property">64.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d669373e27 d669373e39" data-title="Property"><samp class="codeph apex_code">spaceType</samp></td>

              <td class="entry" headers="d669373e30" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ManagedContentSpaceTypeEnum"><samp class="codeph apex_code">ConnectApi.​ManagedContent​SpaceType</samp></a></td>

              <td class="entry" headers="d669373e33" data-title="Description">Type of managed content space. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Content</samp></li>
                  <li class="li"><samp class="codeph apex_code">Marketing</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d669373e36" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d669373e27 d669373e39" data-title="Property">64.0</td>

            </tr>

          </tbody>
        </table>

#### See Also

- [postManagedContentSpace(ManagedContentSpaceInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentSpaces_static_methods.htm#apex_ConnectAPI_ManagedContentSpaces_postManagedContentSpace_2 "Create a managed content space.")