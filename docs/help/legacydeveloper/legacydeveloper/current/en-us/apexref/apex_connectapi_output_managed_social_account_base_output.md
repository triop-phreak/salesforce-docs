---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 62da3b272678e0621391c2507b3e1a2a09c6ad6e6175de67f9750890f581cc30
title: ConnectApi.BaseManagedSocialAccount
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_social_account_base_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_social_account_base_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed19c9c65b7175653e383c356c53b5439cee8bd34b5aa48ebe2138302e774d04
description: Base information describing a managed social account or fan page of a social network.
---
# ConnectApi.BaseManagedSocialAccount

Base information describing a managed social account or fan page of a social network.

This class is abstract.

Superclass of [ConnectApi.ManagedSocialAccount](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_social_account_output.htm "Information describing a managed social account or fan page of a social network.").

<table class="featureTable sort_table" summary="">




            <thead class="thead sorted" align="left">
              <tr>
                <th class="featureTableHeader vertical-align-top " id="d1074145e58">Property Name</th>

                <th class="featureTableHeader vertical-align-top " id="d1074145e61">Type</th>

                <th class="featureTableHeader vertical-align-top " id="d1074145e64">Description</th>

                <th class="featureTableHeader vertical-align-top " id="d1074145e67">Available Version</th>

              </tr>

            </thead>

            <tbody class="tbody">
              <tr>
                <td class="entry" headers="d1074145e58" data-title="Property Name"><samp class="codeph apex_code">defaultResponse​AccountId</samp></td>

                <td class="entry" headers="d1074145e61" data-title="Type">String</td>

                <td class="entry" headers="d1074145e64" data-title="Description">Default response account to use when replying to posts sent to this account.</td>

                <td class="entry" headers="d1074145e67" data-title="Available Version">44.0</td>

              </tr>

              <tr>
                <td class="entry" headers="d1074145e58" data-title="Property Name"><samp class="codeph apex_code">displayName</samp></td>

                <td class="entry" headers="d1074145e61" data-title="Type">String</td>

                <td class="entry" headers="d1074145e64" data-title="Description">Real name (or user name if real name not available) for this account on the social network.</td>

                <td class="entry" headers="d1074145e67" data-title="Available Version">44.0</td>

              </tr>

              <tr>
                <td class="entry" headers="d1074145e58" data-title="Property Name"><samp class="codeph apex_code">externalPictureUrl</samp></td>

                <td class="entry" headers="d1074145e61" data-title="Type">String</td>

                <td class="entry" headers="d1074145e64" data-title="Description">URL to the account's avatar image.</td>

                <td class="entry" headers="d1074145e67" data-title="Available Version">44.0</td>

              </tr>

              <tr>
                <td class="entry" headers="d1074145e58" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>

                <td class="entry" headers="d1074145e61" data-title="Type">String</td>

                <td class="entry" headers="d1074145e64" data-title="Description">Internal SFDC ID for this managed social account.</td>

                <td class="entry" headers="d1074145e67" data-title="Available Version">44.0</td>

              </tr>

              <tr>
                <td class="entry" headers="d1074145e58" data-title="Property Name"><samp class="codeph apex_code">label</samp></td>

                <td class="entry" headers="d1074145e61" data-title="Type">String</td>

                <td class="entry" headers="d1074145e64" data-title="Description">Label for the social account.</td>

                <td class="entry" headers="d1074145e67" data-title="Available Version">44.0</td>

              </tr>

              <tr>
                <td class="entry" headers="d1074145e58" data-title="Property Name"><samp class="codeph apex_code">profileUrl</samp></td>

                <td class="entry" headers="d1074145e61" data-title="Type">String</td>

                <td class="entry" headers="d1074145e64" data-title="Description">URL to the account's profile.</td>

                <td class="entry" headers="d1074145e67" data-title="Available Version">44.0</td>

              </tr>

              <tr>
                <td class="entry" headers="d1074145e58" data-title="Property Name"><samp class="codeph apex_code">socialNetwork</samp></td>

                <td class="entry" headers="d1074145e61" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#SocialNetworkProviderEnumValues"><samp class="codeph apex_code">ConnectApi.​SocialNetworkProvider</samp></a></td>

                <td class="entry" headers="d1074145e64" data-title="Description">Social network that this account belongs to. Values are:<ul class="ul bulletList">
                    <li class="li"><samp class="codeph apex_code">Facebook</samp></li>
                    <li class="li"><samp class="codeph apex_code">GooglePlus</samp></li>
                    <li class="li"><samp class="codeph apex_code">Instagram</samp></li>
                    <li class="li"><samp class="codeph apex_code">InstagramBusiness</samp></li>
                    <li class="li"><samp class="codeph apex_code">KakaoTalk</samp></li>
                    <li class="li"><samp class="codeph apex_code">Kik</samp></li>
                    <li class="li"><samp class="codeph apex_code">Line</samp></li>
                    <li class="li"><samp class="codeph apex_code">LinkedIn</samp></li>
                    <li class="li"><samp class="codeph apex_code">Messenger</samp></li>
                    <li class="li"><samp class="codeph apex_code">Other</samp></li>
                    <li class="li"><samp class="codeph apex_code">Pinterest</samp></li>
                    <li class="li"><samp class="codeph apex_code">QQ</samp></li>
                    <li class="li"><samp class="codeph apex_code">Rypple</samp></li>
                    <li class="li"><samp class="codeph apex_code">SinaWeibo</samp></li>
                    <li class="li"><samp class="codeph apex_code">SMS</samp></li>
                    <li class="li"><samp class="codeph apex_code">Snapchat</samp></li>
                    <li class="li"><samp class="codeph apex_code">Telegram</samp></li>
                    <li class="li"><samp class="codeph apex_code">Twitter</samp></li>
                    <li class="li"><samp class="codeph apex_code">VKontakte</samp></li>
                    <li class="li"><samp class="codeph apex_code">WeChat</samp></li>
                    <li class="li"><samp class="codeph apex_code">WhatsApp</samp></li>
                    <li class="li"><samp class="codeph apex_code">YouTube</samp></li>
                  </ul>
                </td>

                <td class="entry" headers="d1074145e67" data-title="Available Version">44.0</td>

              </tr>

              <tr>
                <td class="entry" headers="d1074145e58" data-title="Property Name"><samp class="codeph apex_code">uniqueName</samp></td>

                <td class="entry" headers="d1074145e61" data-title="Type">String</td>

                <td class="entry" headers="d1074145e64" data-title="Description">Unique name used for distinguishing same name fan pages; acts like a user name for a fan page.</td>

                <td class="entry" headers="d1074145e67" data-title="Available Version">44.0</td>

              </tr>

              <tr>
                <td class="entry" headers="d1074145e58" data-title="Property Name"><samp class="codeph apex_code">username</samp></td>

                <td class="entry" headers="d1074145e61" data-title="Type">String</td>

                <td class="entry" headers="d1074145e64" data-title="Description">Unique user name or handle for this account on the social network.</td>

                <td class="entry" headers="d1074145e67" data-title="Available Version">44.0</td>

              </tr>

            </tbody>

          </table>