---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a0324de95283b5fd554bd67bed3cf94fd8932f3f2ee5b0fbd18532cc46a9ffe6
title: ConnectApi.AbstractDirectoryEntrySummary
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_abstract_directory_entry_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_directory_entry_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a718f8d729b0501e655565925360267b0128ce8f12489c90d5c78f8f75fa8181
description: A directory entry with summary information.
---
# ConnectApi.AbstractDirectoryEntrySummary

A directory entry with summary information.

This class is abstract.

Superclass of:

- [ConnectApi.RepositoryGroupSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_repository_group_summary.htm "A group summary.")
- [ConnectApi.RepositoryUserSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_repository_user_summary.htm "A user summary.")

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d771967e63">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d771967e66">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d771967e69">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d771967e72">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d771967e63" data-title="Property Name"><samp class="codeph apex_code">domain</samp></td>

              <td class="entry" headers="d771967e66" data-title="Type">String</td>

              <td class="entry" headers="d771967e69" data-title="Description"><span class="ph" id="domain"><a name="domain"><!-- --></a>Domain of the directory entry.</span></td>

              <td class="entry" headers="d771967e72" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d771967e63" data-title="Property Name"><samp class="codeph apex_code">email</samp></td>

              <td class="entry" headers="d771967e66" data-title="Type">String</td>

              <td class="entry" headers="d771967e69" data-title="Description"><span class="ph" id="email"><a name="email"><!-- --></a>Email of the directory entry.</span></td>

              <td class="entry" headers="d771967e72" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d771967e63" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d771967e66" data-title="Type">String</td>

              <td class="entry" headers="d771967e69" data-title="Description"><span class="ph" id="id"><a name="id"><!-- --></a>ID of the directory entry.</span></td>

              <td class="entry" headers="d771967e72" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d771967e63" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d771967e66" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#directoryEntryTypeEnum"><samp class="codeph apex_code">ConnectApi.​ContentHub​DirectoryEntry​Type</samp></a></td>

              <td class="entry" headers="d771967e69" data-title="Description">
                <span class="ph" id="type"><a name="type"><!-- --></a>Type of directory entry.</span> Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">GroupEntry</samp></li>
                  <li class="li"><samp class="codeph apex_code">UserEntry</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d771967e72" data-title="Available Version">39.0</td>

            </tr>

          </tbody>

        </table>