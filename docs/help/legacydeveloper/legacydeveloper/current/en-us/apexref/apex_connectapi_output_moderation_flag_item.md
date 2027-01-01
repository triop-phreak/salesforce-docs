---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 779bfd2ddb933b4f8448346770c4bbd8bb264b3c4e0cce7d810cb0544aa1a99e
title: ConnectApi.ModerationFlagItemDetail
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_moderation_flag_item.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_moderation_flag_item.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e50f5ca39d717bb9c783bb87e121ad2dadf23369655be6ebc859e8422a3d977
description: Flag details on a feed item, comment, or file.
---
# ConnectApi.ModerationFlagItemDetail

Flag details on a feed item, comment, or file.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1081984e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1081984e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1081984e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1081984e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1081984e27" data-title="Property Name"><samp class="codeph apex_code">createdBy</samp></td>
              <td class="entry" headers="d1081984e29" data-title="Type">String</td>
              <td class="entry" headers="d1081984e31" data-title="Description"><span class="ph" id="createdBy"><a name="createdBy"><!-- --></a>ID of the user who flagged the item.</span></td>
              <td class="entry" headers="d1081984e33" data-title="Available Version">40.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1081984e27" data-title="Property Name"><samp class="codeph apex_code">createdDate</samp></td>
              <td class="entry" headers="d1081984e29" data-title="Type">Datetime</td>
              <td class="entry" headers="d1081984e31" data-title="Description"><span class="ph" id="createdDate"><a name="createdDate"><!-- --></a>Date when the item was flagged.</span></td>
              <td class="entry" headers="d1081984e33" data-title="Available Version">40.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1081984e27" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d1081984e29" data-title="Type">String</td>

              <td class="entry" headers="d1081984e31" data-title="Description"><span class="ph" id="id"><a name="id"><!-- --></a>ID of the moderation flag.</span></td>

              <td class="entry" headers="d1081984e33" data-title="Available Version">40.0</td>

            </tr>
            <tr>
              <td class="entry" headers="d1081984e27" data-title="Property Name"><samp class="codeph apex_code">moderationType</samp></td>
              <td class="entry" headers="d1081984e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CommunityFlagType"><samp class="codeph apex_code">ConnectApi.​CommunityFlagType</samp></a></td>
              <td class="entry" headers="d1081984e31" data-title="Description">Type of moderation flag. Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">FlagAsInappropriate</samp>—Flag for inappropriate content.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">FlagAsSpam</samp>—Flag for spam.
                  </li>
                </ul>
              </td>
              <td class="entry" headers="d1081984e33" data-title="Available Version">40.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1081984e27" data-title="Property Name"><samp class="codeph apex_code">note</samp></td>
              <td class="entry" headers="d1081984e29" data-title="Type">String</td>
              <td class="entry" headers="d1081984e31" data-title="Description"><span class="ph" id="note"><a name="note"><!-- --></a>Note from user who flagged the item.</span></td>
              <td class="entry" headers="d1081984e33" data-title="Available Version">40.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1081984e27" data-title="Property Name"><samp class="codeph apex_code">visibility</samp></td>
              <td class="entry" headers="d1081984e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CommunityFlagVisibility"><samp class="codeph apex_code">ConnectApi.​CommunityFlag​Visibility</samp></a></td>
              <td class="entry" headers="d1081984e31" data-title="Description">Visibility behavior of a flag for various user types.
                Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph nolang">ModeratorsOnly</samp>—The flag is visible only to users with moderation permissions on the flagged element or item.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">SelfAndModerators</samp>—The flag is visible to the creator of the flag and to users with moderation permissions on the flagged element or item.
                  </li>
                </ul>
              </td>
              <td class="entry" headers="d1081984e33" data-title="Available Version">40.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.ModerationFlagsCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_moderation_flags_collection.htm "A collection of flags on a feed item, comment, or file.")