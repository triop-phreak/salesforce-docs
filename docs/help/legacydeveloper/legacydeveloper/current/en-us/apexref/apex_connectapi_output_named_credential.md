---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6146a29204e5385534bbcc8160068b1749698f82283990648d9e6b538dd3f84f
title: ConnectApi.NamedCredential
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_named_credential.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_named_credential.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: dce66bf5f9281531440553fbbdceaa0b8e7ac1bf4d8d9d02ecd228791b2603ef
description: Named credential associated with an external credential.
---
# ConnectApi.NamedCredential

Named credential associated with an external credential.

![Important](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note_important.png)

#### Important

Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1091420e39">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1091420e42">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1091420e45">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1091420e48">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1091420e39" data-title="Property Name"><samp class="codeph apex_code">calloutOptions</samp></td>

              <td class="entry" headers="d1091420e42" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_named_credential_callout_options.htm" title="Named credential callout options."><samp class="codeph apex_code">ConnectApi.​NamedCredential​CalloutOptions</samp></a></td>

              <td class="entry" headers="d1091420e45" data-title="Description">Callout options for the named credential.</td>

              <td class="entry" headers="d1091420e48" data-title="Available Version">58.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1091420e39" data-title="Property Name"><samp class="codeph apex_code">calloutStatus</samp></td>

              <td class="entry" headers="d1091420e42" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CalloutStatusEnum"><samp class="codeph apex_code">ConnectApi.​CalloutStatus</samp></a></td>

              <td class="entry" headers="d1091420e45" data-title="Description">Indicates whether a named credential is enabled for callout.
                Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Disabled</samp></li>
                  <li class="li"><samp class="codeph apex_code">Enabled</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d1091420e48" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1091420e39" data-title="Property Name"><samp class="codeph apex_code">calloutUrl</samp></td>

              <td class="entry" headers="d1091420e42" data-title="Type">String</td>

              <td class="entry" headers="d1091420e45" data-title="Description">URL of the named credential in a callout.</td>

              <td class="entry" headers="d1091420e48" data-title="Available Version">58.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1091420e39" data-title="Property Name"><samp class="codeph apex_code">createdByNamespace</samp></td>

              <td class="entry" headers="d1091420e42" data-title="Type">String</td>

              <td class="entry" headers="d1091420e45" data-title="Description">Namespace of the package that created the named credential.</td>

              <td class="entry" headers="d1091420e48" data-title="Available Version">59.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1091420e39" data-title="Property Name"><samp class="codeph apex_code">customHeaders</samp></td>

              <td class="entry" headers="d1091420e42" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_credential_custom_header.htm" title="Credential custom header."><samp class="codeph apex_code">ConnectApi.​CredentialCustom​Header</samp></a>&gt;
              </td>

              <td class="entry" headers="d1091420e45" data-title="Description">Custom HTTP headers for the named credential.</td>

              <td class="entry" headers="d1091420e48" data-title="Available Version">58.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1091420e39" data-title="Property Name"><samp class="codeph apex_code">description</samp></td>

              <td class="entry" headers="d1091420e42" data-title="Type">String</td>

              <td class="entry" headers="d1091420e45" data-title="Description">Description of the named credential.</td>

              <td class="entry" headers="d1091420e48" data-title="Available Version">64.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1091420e39" data-title="Property Name"><samp class="codeph apex_code">developerName</samp></td>

              <td class="entry" headers="d1091420e42" data-title="Type">String</td>

              <td class="entry" headers="d1091420e45" data-title="Description">Fully qualified developer name of the named credential.</td>

              <td class="entry" headers="d1091420e48" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1091420e39" data-title="Property Name"><samp class="codeph apex_code">externalCredentials</samp></td>

              <td class="entry" headers="d1091420e42" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_external_credential.htm" title="External credential, including the named credentials and principals associated with it and the type and status of each principal."><samp class="codeph apex_code">ConnectApi.​ExternalCredential</samp></a>&gt;
              </td>

              <td class="entry" headers="d1091420e45" data-title="Description">External credentials used by the named credential.</td>

              <td class="entry" headers="d1091420e48" data-title="Available Version">58.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1091420e39" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d1091420e42" data-title="Type">String</td>

              <td class="entry" headers="d1091420e45" data-title="Description">Named credential ID.</td>

              <td class="entry" headers="d1091420e48" data-title="Available Version">58.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1091420e39" data-title="Property Name"><samp class="codeph apex_code">masterLabel</samp></td>

              <td class="entry" headers="d1091420e42" data-title="Type">String</td>

              <td class="entry" headers="d1091420e45" data-title="Description">Named credential label.</td>

              <td class="entry" headers="d1091420e48" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1091420e39" data-title="Property Name"><samp class="codeph apex_code">networkConnection</samp></td>

              <td class="entry" headers="d1091420e42" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_network_connection.htm" title="External network connection."><samp class="codeph apex_code">ConnectApi.​NetworkConnection</samp></a></td>

              <td class="entry" headers="d1091420e45" data-title="Description">PrivateConnect outbound network connection for the named credential.</td>

              <td class="entry" headers="d1091420e48" data-title="Available Version">58.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1091420e39" data-title="Property Name"><samp class="codeph apex_code">parameters</samp></td>

              <td class="entry" headers="d1091420e42" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_named_credential_parameter.htm" title="Named credential parameter."><samp class="codeph apex_code">ConnectApi.​NamedCredential​Parameter</samp></a>&gt;
              </td>

              <td class="entry" headers="d1091420e45" data-title="Description">Named credential parameters.</td>

              <td class="entry" headers="d1091420e48" data-title="Available Version">58.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1091420e39" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d1091420e42" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#NamedCredentialTypeEnum"><samp class="codeph apex_code">ConnectApi.​NamedCredentialType</samp></a></td>

              <td class="entry" headers="d1091420e45" data-title="Description">Type of named credential.
                Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">PrivateEndpoint</samp></li>
                  <li class="li"><samp class="codeph apex_code">SecuredEndpoint</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d1091420e48" data-title="Available Version">58.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1091420e39" data-title="Property Name"><samp class="codeph apex_code">url</samp></td>

              <td class="entry" headers="d1091420e42" data-title="Type">String</td>

              <td class="entry" headers="d1091420e45" data-title="Description">Connect REST API URL of the named credential.</td>

              <td class="entry" headers="d1091420e48" data-title="Available Version">58.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.ExternalCredential](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_external_credential.htm "External credential, including the named credentials and principals associated with it and the type and status of each principal.")
- [ConnectApi.NamedCredentialList](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_named_credential_list.htm "List of named credentials.")