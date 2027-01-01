---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f55b66a7d7785622007cb95c34c248ac95a2565ed3f4b0f5b0df4b3ca9d7d8b7
title: ConnectApi.ContentHubRepositoryAuthentication
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_content_hub_repository_authentication.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_content_hub_repository_authentication.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6421a9bd48d2d8e4530effb9c30c466f3103a42043ac44714e8c802bba16ad59
description: Authentication information for a repository.
---
# ConnectApi.ContentHubRepositoryAuthentication

Authentication information for a repository.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d920838e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d920838e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d920838e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d920838e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d920838e27" data-title="Property Name"><samp class="codeph apex_code">authFlowUrl</samp></td>
              <td class="entry" headers="d920838e29" data-title="Type">String</td>
              <td class="entry" headers="d920838e31" data-title="Description">
                <div class="p" id="authFlowUrlDesc">
                  <a name="authFlowUrlDesc"><!-- --></a><span class="ph" id="authFlowUrlIntro"><a name="authFlowUrlIntro"><!-- --></a>Depends on the <samp class="codeph apex_code">authProtocol</samp>.</span><a name="authFlowUrlList"><!-- --></a>
                  <ul class="ul bulletList" id="authFlowUrlList">
                    <li class="li">
                      <samp class="codeph apex_code">NoAuthentication</samp>—<samp class="codeph apex_code"><span class="keyword">null</span></samp>.
                    </li>

                    <li class="li">
                      <samp class="codeph apex_code">Oauth</samp>—URL to start the OAuth
                      flow.
                    </li>

                    <li class="li">
                      <samp class="codeph apex_code">Password</samp>—URL to the
                      authentication settings for external systems.
                    </li>

                  </ul>
                </div>

              </td>
              <td class="entry" headers="d920838e33" data-title="Available Version">40.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d920838e27" data-title="Property Name"><samp class="codeph apex_code">authProtocol</samp></td>
              <td class="entry" headers="d920838e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#authProtocolEnum">ConnectApi.​ContentHubAuthentication​Protocol</a></td>
              <td class="entry" headers="d920838e31" data-title="Description">Authentication protocol used for the repository. Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">NoAuthentication</samp>—Repository doesn’t require authentication.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Oauth</samp>—Repository uses OAuth authentication protocol.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Password</samp>—Repository uses user name and password authentication protocol.
                  </li>
                </ul>
              </td>
              <td class="entry" headers="d920838e33" data-title="Available Version">40.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d920838e27" data-title="Property Name"><samp class="codeph apex_code">userHas​AuthSettings</samp></td>
              <td class="entry" headers="d920838e29" data-title="Type">Boolean</td>
              <td class="entry" headers="d920838e31" data-title="Description"><span class="ph" id="userHasAuthSettings"><a name="userHasAuthSettings"><!-- --></a>Specifies whether the user has credentials or the administrator
                  configured the external data source to use the same set of credentials for every
                  user (<samp class="codeph apex_code"><span class="keyword">true</span></samp>). Otherwise, <samp class="codeph apex_code"><span class="keyword">false</span></samp>.</span></td>
              <td class="entry" headers="d920838e33" data-title="Available Version">40.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.ContentHubRepository](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_content_hub_repository.htm "A repository.")