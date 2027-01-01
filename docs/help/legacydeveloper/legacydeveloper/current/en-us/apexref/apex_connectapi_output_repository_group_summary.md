---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a199e8ea2370e1347fe163f7837cdbeb6ab4b3e0322eed797e81ba13462059a9
title: ConnectApi.RepositoryGroupSummary
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_repository_group_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_repository_group_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32549a2c19c2def229cd69fd36547e91a1388025438dbad4b1d38803a3a97055
description: A group summary.
---
# ConnectApi.RepositoryGroupSummary

A group summary.

Subclass of [ConnectApi.AbstractDirectoryEntrySummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_directory_entry_summary.htm "A directory entry with summary information.").

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1209131e47">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1209131e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1209131e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1209131e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1209131e47" data-title="Property Name"><samp class="codeph apex_code">groupType</samp></td>

              <td class="entry" headers="d1209131e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#directoryEntryTypeEnum"><samp class="codeph apex_code">ConnectApi.​ContentHub​GroupType</samp></a></td>

              <td class="entry" headers="d1209131e53" data-title="Description">Type of group. Values
                are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph nolang">Everybody</samp>—Group is public to everybody.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">EverybodyInDomain</samp>—Group is public to everybody in the same domain.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">Unknown</samp>—Group type is unknown.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d1209131e56" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1209131e47" data-title="Property Name"><samp class="codeph apex_code">name</samp></td>

              <td class="entry" headers="d1209131e50" data-title="Type">String</td>

              <td class="entry" headers="d1209131e53" data-title="Description"><span class="ph" id="name"><a name="name"><!-- --></a>Name of the group.</span></td>

              <td class="entry" headers="d1209131e56" data-title="Available Version">39.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.ExternalFilePermissionInformation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_external_file_permission_information.htm "External file permission information.")