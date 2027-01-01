---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 31ecb2989392a435dbe3968147a88ee1f66b7fd9ceb4ad34a048e382ec6d71b0
title: ConnectApi.RepositoryFolderItem
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_repository_folder_item.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_repository_folder_item.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9af7a85ddcbecf83aa589da2f394c519f031192a1ddcfc3b9d8ddb324bee158f
description: A folder item.
---
# ConnectApi.RepositoryFolderItem

A folder item.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1208074e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1208074e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1208074e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1208074e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1208074e27" data-title="Property Name"><samp class="codeph apex_code">file</samp></td>
              <td class="entry" headers="d1208074e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_repository_file_summary.htm#apex_connectapi_output_repository_file_summary" title="A summary of a repository file."><samp class="codeph apex_code">ConnectApi.​Repository​FileSummary</samp></a></td>
              <td class="entry" headers="d1208074e31" data-title="Description">If the folder item is a file, the file summary. If the folder item is a folder, <samp class="codeph nolang">null</samp>.</td>
              <td class="entry" headers="d1208074e33" data-title="Available Version">39.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1208074e27" data-title="Property Name"><samp class="codeph apex_code">folder</samp></td>
              <td class="entry" headers="d1208074e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_repository_folder_summary.htm#apex_connectapi_output_repository_folder_summary" title="A summary of a repository folder."><samp class="codeph apex_code">ConnectApi.​Repository​FolderSummary</samp></a></td>
              <td class="entry" headers="d1208074e31" data-title="Description">If the folder item is a folder, the folder summary. If the folder item is a file, <samp class="codeph nolang">null</samp>.</td>
              <td class="entry" headers="d1208074e33" data-title="Available Version">39.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1208074e27" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>
              <td class="entry" headers="d1208074e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ContentHubFolderItemType"><samp class="codeph apex_code">ConnectApi.​FolderItemType</samp></a></td>
              <td class="entry" headers="d1208074e31" data-title="Description">Type of item in a folder. Values
                are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">file</samp></li>
                  <li class="li"><samp class="codeph apex_code">folder</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d1208074e33" data-title="Available Version">39.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.RepositoryFolderItemsCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_repository_folder_items_collection.htm "A collection of repository folder items.")