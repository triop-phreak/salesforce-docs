---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 8c00d8139ad8da08cc8f8c05bf26afdc290143f36729ae0934af9b71355cf7e9
title: ConnectApi.ContentHubProviderType
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_content_hub_provider_type.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_content_hub_provider_type.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2861b8825a3fe24cd9ef211808cd043ef65ee6cf593d8c0699b6f90b6e9b31c
description: The type of repository.
---
# ConnectApi.ContentHubProviderType

The type of repository.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d919758e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d919758e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d919758e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d919758e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d919758e27" data-title="Property Name"><samp class="codeph apex_code">label</samp></td>
              <td class="entry" headers="d919758e29" data-title="Type">String</td>
              <td class="entry" headers="d919758e31" data-title="Description">Localized label of the provider type.</td>
              <td class="entry" headers="d919758e33" data-title="Available Version">39.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d919758e27" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>
              <td class="entry" headers="d919758e29" data-title="Type">String</td>
              <td class="entry" headers="d919758e31" data-title="Description">Provider type. One of these values:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">ContentHubBox</samp></li>
                  <li class="li"><samp class="codeph nolang">ContentHubGDrive</samp></li>
                  <li class="li"><samp class="codeph nolang">ContentHubSharepoint</samp></li>
                  <li class="li"><samp class="codeph nolang">ContentHubSharepointOffice365</samp></li>
                  <li class="li"><samp class="codeph nolang">ContentHubSharepointOneDrive</samp></li>
                  <li class="li"><samp class="codeph nolang">SimpleUrl</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d919758e33" data-title="Available Version">39.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.ContentHubRepository](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_content_hub_repository.htm "A repository.")