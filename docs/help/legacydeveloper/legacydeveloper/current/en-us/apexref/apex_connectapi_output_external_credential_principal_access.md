---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 75cd0ef44851472e5eb9c447c9dac0b12fd4c7e92b84b83aa7749f10f0e6a154
title: ConnectApi.ExternalCredentialPrincipalAccess
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_external_credential_principal_access.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_external_credential_principal_access.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 778d4f36e19d55ecc6cf6192c7eca130a2ac6cada1e29354dbd17aa49d0e445e
description: External credential principal access.
---
# ConnectApi.ExternalCredentialPrincipalAccess

External credential principal access.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d977796e26">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d977796e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d977796e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d977796e32">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d977796e26" data-title="Property Name"><samp class="codeph apex_code">developerName</samp></td>
              <td class="entry" headers="d977796e28" data-title="Type">String</td>
              <td class="entry" headers="d977796e30" data-title="Description">Developer name of the associated access entity.</td>
              <td class="entry" headers="d977796e32" data-title="Available Version">58.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d977796e26" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>
              <td class="entry" headers="d977796e28" data-title="Type">String</td>
              <td class="entry" headers="d977796e30" data-title="Description">ID of the associated access entity.</td>
              <td class="entry" headers="d977796e32" data-title="Available Version">58.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d977796e26" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>
              <td class="entry" headers="d977796e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ExternalCredentialPrincipalAccessType"><samp class="codeph apex_code">ConnectApi.​ExternalCredential​PrincipalAccessType</samp></a></td>
              <td class="entry" headers="d977796e30" data-title="Description">Access type of the external credential principal. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">PermissionSet</samp></li>
                  <li class="li"><samp class="codeph apex_code">PermissionSetGroup</samp></li>
                  <li class="li"><samp class="codeph apex_code">Profile</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d977796e32" data-title="Available Version">58.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.ExternalCredentialPrincipal](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_external_credential_principal.htm "External credential principal.")