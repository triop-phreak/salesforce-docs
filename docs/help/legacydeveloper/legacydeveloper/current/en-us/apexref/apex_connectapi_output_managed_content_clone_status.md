---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 261bc0fb8ed14aa3ec5d56b7af262bf3412429d67d49950f6ef46641e37b556a
title: ConnectApi.ManagedContentCloneStatus
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_clone_status.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_clone_status.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a62c92cf3bbe1ec33797a3e8569a64f842d32594050f832cc35d9804099fc4d
description: Information about managed content's clone status.
---
# ConnectApi.ManagedContentCloneStatus

Information about managed content's clone status.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1042466e26">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1042466e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1042466e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1042466e32">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1042466e26" data-title="Property Name"><samp class="codeph apex_code">label</samp></td>
              <td class="entry" headers="d1042466e28" data-title="Type">String</td>
              <td class="entry" headers="d1042466e30" data-title="Description">Localized label for the status.</td>
              <td class="entry" headers="d1042466e32" data-title="Available Version">61.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1042466e26" data-title="Property Name"><samp class="codeph apex_code">status</samp></td>
              <td class="entry" headers="d1042466e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#managedContentCloneStatusEnum"><samp class="codeph apex_code">ConnectApi.​ManagedContent​CloneStatus</samp></a></td>
              <td class="entry" headers="d1042466e30" data-title="Description">Status of the managed content clone.
                Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">PartialSuccess</samp></li>
                  <li class="li"><samp class="codeph nolang">Success</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d1042466e32" data-title="Available Version">61.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.ManagedContentDocumentClone](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_document_clone.htm "Managed content document clone.")