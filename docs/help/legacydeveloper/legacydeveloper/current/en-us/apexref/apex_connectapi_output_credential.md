---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 33c96f3c5bb201ba21855a1fb84a394ade9d2401628a2f3da2cd6a55b73a89c7
title: ConnectApi.Credential
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_credential.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_credential.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a97afb2e2d826b224124a4f935864de386bd8f0278201538eb0fd7e6ad5850f6
description: Credential.
---
# ConnectApi.Credential

Credential.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d925840e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d925840e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d925840e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d925840e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d925840e27" data-title="Property Name"><samp class="codeph apex_code">authentication​Protocol</samp></td>

              <td class="entry" headers="d925840e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CredentialAuthenticationProtocolEnum"><samp class="codeph apex_code">ConnectApi.​CredentialAuthentication​Protocol</samp></a></td>

              <td class="entry" headers="d925840e31" data-title="Description">Authentication protocol of the external credential. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">AwsSv4</samp></li>
                  <li class="li"><samp class="codeph apex_code">Basic</samp></li>
                  <li class="li"><samp class="codeph apex_code">Custom</samp></li>
                  <li class="li"><samp class="codeph apex_code">Jwt</samp></li>
                  <li class="li"><samp class="codeph apex_code">OAuth</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d925840e33" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d925840e27" data-title="Property Name"><samp class="codeph apex_code">authentication​ProtocolVariant</samp></td>

              <td class="entry" headers="d925840e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CredentialAuthenticationProtocolVariantEnum"><samp class="codeph apex_code">ConnectApi.​CredentialAuthentication​ProtocolVariant</samp></a></td>

              <td class="entry" headers="d925840e31" data-title="Description">Authentication protocol variant of the external credential. Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">AwsSv4_STS</samp>—AWS Signature Version 4 with Security Token Service.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">ClientCredentialsClientSecret</samp>—OAuth 2.0 Client Credentials client secret. Client secrets are sent in the callout’s request body.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">ClientCredentialsClientSecretBasic</samp>—OAuth 2.0 Client Credentials client secret. Client secrets are sent in the callout’s authorization header, as with Basic authentication.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">ClientCredentialsJwtAssertion</samp>—OAuth 2.0 Client Credentials JSON Web Token assertion.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">JwtBearer</samp>—OAuth 2.0 JSON Web Token bearer flow.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">NoAuthentication</samp>—No authentication.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">RolesAnywhere</samp>—AWS Signature Version 4 with Identity and Access Management (IAM) Roles Anywhere.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d925840e33" data-title="Available Version">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d925840e27" data-title="Property Name"><samp class="codeph apex_code">authentication​Status</samp></td>

              <td class="entry" headers="d925840e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CredentialAuthenticationStatusEnum"><samp class="codeph apex_code">ConnectApi.​CredentialAuthentication​Status</samp></a></td>

              <td class="entry" headers="d925840e31" data-title="Description">Status of the credential authentication.</td>

              <td class="entry" headers="d925840e33" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d925840e27" data-title="Property Name"><samp class="codeph apex_code">credentials</samp></td>

              <td class="entry" headers="d925840e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map" title="Contains methods for the Map collection type.">Map</a>&lt;String, <samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_credential_value.htm" title="Credential value.">ConnectApi.​CredentialValue</a></samp>&gt;
              </td>

              <td class="entry" headers="d925840e31" data-title="Description">Map of protocol-specific credentials.</td>

              <td class="entry" headers="d925840e33" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d925840e27" data-title="Property Name"><samp class="codeph apex_code">externalCredential</samp></td>

              <td class="entry" headers="d925840e29" data-title="Type">String</td>

              <td class="entry" headers="d925840e31" data-title="Description">Fully qualified developer name of the external credential.</td>

              <td class="entry" headers="d925840e33" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d925840e27" data-title="Property Name"><samp class="codeph apex_code">principalName</samp></td>

              <td class="entry" headers="d925840e29" data-title="Type">String</td>

              <td class="entry" headers="d925840e31" data-title="Description">Name of the external credential named principal.</td>

              <td class="entry" headers="d925840e33" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d925840e27" data-title="Property Name"><samp class="codeph apex_code">principalType</samp></td>

              <td class="entry" headers="d925840e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CredentialPrincipalTypeEnum"><samp class="codeph apex_code">ConnectApi.​CredentialPrincipal​Type</samp></a></td>

              <td class="entry" headers="d925840e31" data-title="Description">Type of credential principal. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">AwsStsPrincipal</samp></li>
                  <li class="li"><samp class="codeph apex_code">NamedPrincipal</samp></li>
                  <li class="li"><samp class="codeph apex_code">PerUserPrincipal</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d925840e33" data-title="Available Version">56.0</td>

            </tr>

          </tbody>
        </table>