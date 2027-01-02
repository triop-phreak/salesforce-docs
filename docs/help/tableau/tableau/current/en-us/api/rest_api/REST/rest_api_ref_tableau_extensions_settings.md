---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71af54bb47443aaf24138a28a270255793958cbadf23b8574e2a8529e9a58b1b
title: Tableau Extensions Settings Methods
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/rest_api/REST/rest_api_ref_tableau_extensions_settings.md
canonical_url: https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_tableau_extensions_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c37e0b4f80000984db3ddee8a56867f7d44dd784ace6132a1ba2fa801b5cca66
description: Tableau extensions settings control which dashboard extensions are allowed to run on a Tableau Server, and on a site on Server or Cloud
---
[Skip to main content](#main-content)

# Tableau Extensions Settings Methods

Tableau extensions settings control which dashboard extensions are allowed to run on a Tableau Server, and on a site on Server or Cloud.

Server rules have the form of a "blocklist" that contains domain names. Site rules consist of a "safelist" that contains extension URLs. If a domain is on a server's blocklist, then no extension under that domain can run on that server. If the URL of an extension is not on the safelist for a site, then that extension cannot run on that site. The server blocklist takes precedence, so if the domain of an extension URL is on the server blocklist it is not allowed on a site even if that extension's URL is on the site safelist.

Server rules have the form of a "blocklist" that contains domain names. Site rules consist of a "safelist" that contains extension URLs. If a domain is on a server's blocklist, then no extension under that domain can run on that server. If the URL of an extension is not on the safelist for a site, then that extension cannot run on that site. The server blocklist takes precedence, so if the domain of an extension URL is on the server blocklist it is not allowed on a site even if that extension's URL is on the site safelist.

Using the site methods of the Tableau Server REST API you can:

- Enable or disable dashboard extensions at the site or server level
- List the dashboard settings of a site or server

This functionality relates to the UI elements and concepts described at: [Sites Overview](https://help.tableau.com/current/server-linux/en-us/sites_intro.htm).

## List Tableau extensions server settings

Lists the settings for extensions of a server.

**Version:** Available in API 3.21 (Tableau Server 2023.3) and later. Not available for Tableau Cloud. _[Version Overview](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_versions.htm)_

**License:** No additional license required.

**Permissions:** This method can only be called by users with server administrator permissions.  _[Permissions Overview](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_permissions.htm)_

**JWT Access Scope:** tableau:extensions\_server\_settings:read

- Scope added in API 3.27 (Tableau Cloud December 2025 / Server 2025.3).
- For more information, see [Access scopes for UATs](https://help.tableau.com/current/api/cloud-manager/en-us/docs/unified_access_tokens.html#scopes) (Cloud) and access scopes for connected apps: [Cloud](https://help.tableau.com/current/online/en-us/connected_apps_scopes.htm), [Server-Windows](https://help.tableau.com/current/server/en-us/connected_apps_scopes.htm), or [Server-Linux](https://help.tableau.com/current/server-linux/en-us/connected_apps_scopes.htm).

#### URI

GET /api/api-version/settings/extensions

#### URI Parameter Values

<table class="api-parameters-table"><colgroup><col class="api-parameters-table-col-1-wide"> <col></colgroup><tbody><tr><td><span class="api-placeholder">api-version</span></td><td>The version of the API to use, such as <code><span class="mc-variable Variables.REST-API-Version variable">3.30</span></code>. For more information, see <a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_versions.htm" class="xref">REST API and Resource Versions</a>.</td></tr></tbody></table>

#### Request Body

None

#### cURL Request Example

`curl -X GET "http://MY-SERVER/api/3.30/settings/extensions" -H "Content-Type: application/xml" -H "X-Tableau-Auth: SBGBfOYRSN2JoFe866wpIg|hLI0ZzWmK3xfMtwD8WoztCMqfWaFdcCj|a946d998-2ead-4894-bb50-1054a91dcab3"`

#### Response Code

200

#### Response Body

Copy

```
<tsRequest><extensionsServerSettings>        <extensionsGloballyEnabled>true</extensionsGloballyEnabled>        <blockList>https://test.com</blockList>    </extensionsServerSettings></tsRequest>
```

Copy

```
{  "extensionsServerSettings": {    "extensionsGloballyEnabled": "true",    "blockList": "https://test.com"  }}
```

#### Errors

<table class="api-error-table"><colgroup><col class="api-error-table-col-1"> <col class="api-error-table-col-2"> <col class="api-error-table-col-3"> <col></colgroup><tbody><tr><th>HTTP status</th><th><code>error</code> Code</th><th>Condition</th><th>Details</th></tr><tr><td>400</td><td>400000</td><td>Bad Request</td><td>The content of the request body is missing or incomplete, or contains malformed XML.</td></tr><tr><td>401</td><td>401002</td><td>Unauthorized Access</td><td>The authentication token provided in the request header was invalid or has expired.</td></tr><tr><td>403</td><td>403000</td><td>Non-admin access forbidden</td><td>The client attempted to access an API method while signed in as a non-administrator user.</td></tr><tr><td>404</td><td>404000</td><td>Bad Request</td><td>The requested resource could not be found.</td></tr><tr><td>500</td><td>500000</td><td>Internal Server Error</td><td>The request could not be completed.</td></tr></tbody></table>

For more information, see [Handling Errors](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_errors.htm).

## List Tableau extensions site settings

Lists the settings for extensions of a site.

**Version:** Available in API 3.21 (Tableau Cloud June 2023 / Tableau Server 2023.3) and later. _[Version Overview](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_versions.htm)_

**License:** No additional license required.

**Permissions:** Any authenticated user can list the extension settings for a site using this method.  _[Permissions Overview](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_permissions.htm)_

- In addition, the `extensionsEnabled`must be set to `true` and access scope enabled at dashboard render time by any users viewing a workbook that contains an extension so that read access is not restricted by role.

**JWT Access Scope:** tableau:extensions\_site\_settings:embed

- Scope added in API 3.27 (Tableau Cloud December 2025 / Server 2025.3).
- For more information, see [Access scopes for UATs](https://help.tableau.com/current/api/cloud-manager/en-us/docs/unified_access_tokens.html#scopes) (Cloud) and access scopes for connected apps: [Cloud](https://help.tableau.com/current/online/en-us/connected_apps_scopes.htm), [Server-Windows](https://help.tableau.com/current/server/en-us/connected_apps_scopes.htm), or [Server-Linux](https://help.tableau.com/current/server-linux/en-us/connected_apps_scopes.htm).

#### URI

GET /api/api-version/sites/site-luid/settings/extensions

#### URI Parameter Values

<table class="api-parameters-table"><colgroup><col class="api-parameters-table-col-1-wide"> <col></colgroup><tbody><tr><td><span class="api-placeholder">api-version</span></td><td>The version of the API to use, such as <code><span class="mc-variable Variables.REST-API-Version variable">3.30</span></code>. For more information, see <a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_versions.htm" class="xref">REST API and Resource Versions</a>.</td></tr><tr><td><span class="api-placeholder">site-luid</span></td><td>The LUID for the site.</td></tr></tbody></table>

#### Request Body

None

#### cURL Request Example

`curl --location "http://MY-SERVER/api/3.30/sites/a946d998-2ead-4894-bb50-1054a91dcab3/settings/extensions " --header "X-Tableau-Auth: SBGBfOYRSN2JoFe866wpIg|hLI0ZzWmK3xfMtwD8WoztCMqfWaFdcCj|a946d998-2ead-4894-bb50-1054a91dcab3"`

#### Response Code

200

#### Response Body

Copy

```
<tsResponse>    <extensionsSiteSettings>        <extensionsEnabled>true</extensionsEnabled>        <useDefaultSetting>false</useDefaultSetting>        <safeList>            <url>http://localhost:9123/Dynamic.html</url>            <fullDataAllowed>true</fullDataAllowed>            <promptNeeded>true</promptNeeded>        </safeList>        <allowTrusted>true</allowTrusted>          <includeSandboxed>true</includeSandboxed>         <includeTableauBuilt>true</includeTableauBuilt>         <includePartnerBuilt>false</includePartnerBuilt>    </extensionsSiteSettings></tsResponse>
```

Copy

```
{  "extensionsEnabled": "true",  "useDefaultSetting": "false",  "safeList": [  {    "url": "http://localhost:9123/Dynamic.html",    "fullDataAllowed": true,    "promptNeeded": true    }   ],  "allowTrusted": true,    "includeSandboxed": true,    "includeTableauBuilt": true,    "includePartnerBuilt": false  }}
```

#### Errors

<table class="api-error-table"><colgroup><col class="api-error-table-col-1"> <col class="api-error-table-col-2"> <col class="api-error-table-col-3"> <col></colgroup><tbody><tr><th>HTTP status</th><th><code>error</code> Code</th><th>Condition</th><th>Details</th></tr><tr><td>400</td><td>400000</td><td>Bad Request</td><td>The content of the request body is missing or incomplete, or contains malformed XML.</td></tr><tr><td>401</td><td>401002</td><td>Unauthorized Access</td><td>The authentication token provided in the request header was invalid or has expired.</td></tr><tr><td>403</td><td>403000</td><td>Non-admin access forbidden</td><td>The client attempted to access an API method while signed in as a non-administrator user.</td></tr><tr><td>404</td><td>404000</td><td>Site Not Found</td><td>The site ID in the URI doesn't correspond to an existing site.</td></tr><tr><td>500</td><td>500000</td><td>Internal Server Error</td><td>The request could not be completed.</td></tr></tbody></table>

For more information, see [Handling Errors](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_errors.htm).

## Update Tableau extensions server settings

Updates the settings for extensions of a server.

**Version:** Available in API 3.21 ( Tableau Server 2023.3) and later. Not available for Tableau Cloud. _[Version Overview](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_versions.htm)_

**License:** No additional license required.

**Permissions:** This method can only be called by users with server administrator permissions.  _[Permissions Overview](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_permissions.htm)_

**JWT Access Scope:** tableau:extensions\_server\_settings:update

- Scope added in API 3.27 (Tableau Cloud December 2025 / Server 2025.3).
- For more information, see [Access scopes for UATs](https://help.tableau.com/current/api/cloud-manager/en-us/docs/unified_access_tokens.html#scopes) (Cloud) and access scopes for connected apps: [Cloud](https://help.tableau.com/current/online/en-us/connected_apps_scopes.htm), [Server-Windows](https://help.tableau.com/current/server/en-us/connected_apps_scopes.htm), or [Server-Linux](https://help.tableau.com/current/server-linux/en-us/connected_apps_scopes.htm).

#### URI

PUT /api/api-version/settings/extensions

#### URI Parameter Values

<table class="api-parameters-table"><colgroup><col class="api-parameters-table-col-1-wide"> <col></colgroup><tbody><tr><td><span class="api-placeholder">api-version</span></td><td>The version of the API to use, such as <code><span class="mc-variable Variables.REST-API-Version variable">3.30</span></code>. For more information, see <a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_versions.htm" class="xref">REST API and Resource Versions</a>.</td></tr></tbody></table>

#### Request Body

Copy

```
<tsRequest>  <extensionsServerSettings>    <extensionsGloballyEnabled>true</extensionsGloballyEnabled>      <blockList>https://test.com</blockList>  </extensionsServerSettings></tsRequest>
```

Copy

```
{  "extensionsServerSettings": {    "extensionsGloballyEnabled": "true",    "blockList": "https://test.com"  }}
```

#### Request Attributes

<table class="api-parameters-table">
                                <colgroup>
                                    <col class="api-parameters-table-col-1">
                                    <col>
                                </colgroup>
                                <tbody>
                                    <tr>
                                        <td><code>extensionsEnabled</code>
                                        </td>
                                        <td>
                                            <p>
								Required. Boolean. If <code>true</code> extensions are allowed to run on the server. If <code>false</code> all extentions are disabled on the server.</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><code>blocklist</code>
                                        </td>
                                        <td>
                                            <p>(Optional) Array. A list of domains that are not allowed to serve extensions to the Tableau Server. Domains are in the form of
                                <code>https://blocked_example.com</code></p>
                                            <p>(Optional) String. The URL of the extension you want to from the server.</p>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>

#### cURL Request Example

`curl --location --request PUT "http://MY-SERVER/api/3.30/settings/extensions" --header "Content-Type: application/xml" --header "X-Tableau-Auth: YqB9_MHoTHO26HGsFBFEBg|bQDOIH4MsqFGvUDYTrRYh633vrZHBt6d|a946d998-2ead-4894-bb50-1054a91dcab3" --data "truehttps://test.com "`

#### Response Code

200

#### Response Body

Copy

```
<tsRequest>  <extensionsServerSettings>   <extensionsGloballyEnabled>true</extensionsGloballyEnabled>   <blockList>https://test.com</blockList>  </extensionsServerSettings></tsRequest>
```

Copy

```
{  "extensionsServerSettings": {    "extensionsGloballyEnabled": "true",    "blockList": "https://test.com"  }}
```

#### Errors

<table class="api-error-table"><colgroup><col class="api-error-table-col-1"> <col class="api-error-table-col-2"> <col class="api-error-table-col-3"> <col></colgroup><tbody><tr><th>HTTP status</th><th><code>error</code> Code</th><th>Condition</th><th>Details</th></tr><tr><td>400</td><td>400000</td><td>Bad Request</td><td>The content of the request body is missing or incomplete, or contains malformed XML.</td></tr><tr><td>401</td><td>401002</td><td>Unauthorized Access</td><td>The authentication token provided in the request header was invalid or has expired.</td></tr><tr><td>403</td><td>403000</td><td>Non-admin access forbidden</td><td>The client attempted to access an API method while signed in as a non-administrator user.</td></tr><tr><td>404</td><td>404000</td><td>Bad Request</td><td>The requested resource could not be found.</td></tr><tr><td>500</td><td>500000</td><td>Internal Server Error</td><td>The request could not be completed.</td></tr></tbody></table>

For more information, see [Handling Errors](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_errors.htm).

## Update Tableau extensions site settings

Updates the settings for extensions of a site.

**Version:** Available in API 3.21 (Tableau Cloud June 2023 / Tableau Server 2023.3) and later. _[Version Overview](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_versions.htm)_

**License:** No additional license required.

**Permissions:** This method can only be called by users with site or server administrator.  _[Permissions Overview](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_permissions.htm)_

**JWT Access Scope:** tableau:extensions\_site\_settings:update

- Scope added in API 3.27 (Tableau Cloud December 2025 / Server 2025.3).
- For more information, see [Access scopes for UATs](https://help.tableau.com/current/api/cloud-manager/en-us/docs/unified_access_tokens.html#scopes) (Cloud) and access scopes for connected apps: [Cloud](https://help.tableau.com/current/online/en-us/connected_apps_scopes.htm), [Server-Windows](https://help.tableau.com/current/server/en-us/connected_apps_scopes.htm), or [Server-Linux](https://help.tableau.com/current/server-linux/en-us/connected_apps_scopes.htm).

#### URI

PUT /api/api-version/sites/site-luid/settings/extensions

#### URI Parameter Values

<table class="api-parameters-table"><colgroup><col class="api-parameters-table-col-1-wide"> <col></colgroup><tbody><tr><td><span class="api-placeholder">api-version</span></td><td>The version of the API to use, such as <code><span class="mc-variable Variables.REST-API-Version variable">3.30</span></code>. For more information, see <a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_versions.htm" class="xref">REST API and Resource Versions</a>.</td></tr><tr><td><span class="api-placeholder">site-luid</span></td><td>The LUID for the site.</td></tr></tbody></table>

#### Request Body

Copy

```
<tsRequest>  <extensionsSiteSettings>    <extensionsEnabled>true</extensionsEnabled>    <useDefaultSetting>false</useDefaultSetting>    <safeList>      <url>http://localhost:9123/Dynamic.html</url>      <fullDataAllowed>true</fullDataAllowed>      <promptNeeded>true</promptNeeded>    </safeList>    <allowTrusted>true</allowTrusted>      <includeSandboxed>true</includeSandboxed>      <includeTableauBuilt>true</includeTableauBuilt>      <includePartnerBuilt>false</includePartnerBuilt>  </extensionsSiteSettings></tsRequest>
```

Copy

```
{     "extensionsSiteSettings": {  "extensionsEnabled": true,  "useDefaultSetting": false,  "safeList": [    {    "url": "http://localhost:9123/Dynamic.html",    "fullDataAllowed": true,    "promptNeeded": true    }   ],  "allowTrusted": true,  "includeSandboxed": true,  "includeTableauBuilt": true,  "includePartnerBuilt": false  } }
```

#### Request Attributes

<table class="api-parameters-table">
                                <colgroup>
                                    <col class="api-parameters-table-col-1">
                                    <col>
                                </colgroup>
                                <tbody>
                                    <tr>
                                        <td><code>extensionsEnabled</code>
                                        </td>
                                        <td>
                                            <p>
								Required. Boolean. If <b>true</b>, extensions are allowed to run on the site. If false, no extensions
                                are aloowed to run on the site even if their URL is in the site safelist.</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><code>useDefaultSetting</code>
                                        </td>
                                        <td>(Optional) Boolean. If extensions are enabled on the server, the default settings allow extensions to run on a site, provided the extension is not specifically blocked on the server. </td>
                                    </tr>
                                    <tr>
                                        <td><code>safeList url</code>
                                        </td>
                                        <td>
                                            <p>(Optional) Array. The list of URLs of the extensions allow to run on the site. <a href="https://help.tableau.com/current/online/en-us/dashboard_extensions_server.htm#using-regular-expressions-in-the-safe-list-url" target="_blank">Regular expressions are supported</a>.</p>
                                            <p>An extension permissions to run an a site are also dependent on the domain of the URL not being present on the server blocklist, and server and site extension enablement being <code>true</code>.</p>
                                            <p class="note">Note that updating the safelist replaces the existing list with the new list. If you want to add a URL to the existing list, you must also include the existing URLs in the new list.</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><code>safeList fullDataAllowed</code>
                                        </td>
                                        <td>(Optional) Boolean. Set to <b>true</b> to allow the extension full access to the underlying data. By default, when you add an extension to the safe list, the extension only has access to the summary (or aggregated) data. Many extensions require full data access to function properly.</td>
                                    </tr>
                                    <tr>
                                        <td><code>safeList promptNeeded</code>
                                        </td>
                                        <td>(Optional) Boolean.  The prompt tells users details about the extension and whether the extension has access to full data. Set to <b>true</b> to give users the ability to allow or deny the extension from running. Set to <b>false</b> to hide this prompt from users, allowing the extension to run immediately.

</td>
                                    </tr>
                                    <tr>
                                        <td><code>allowTrusted</code>
                                        </td>
                                        <td>(Optional) Boolean. If <code>true</code>, specific categories of extensions (sandboxed, Tableau-built, or partner-built) are allowed to run by default on the site. If <code>false</code>, no extensions are allowed unless they are explicitly added to the safeList.</td>
                                    </tr>
                                    <tr>
                                        <td><code>includeSandboxed</code>
                                        </td>
                                        <td>(Optional) Boolean. Valid only if <code>allowTrusted </code>is <code>true</code>. When true, sandboxed extensions are allowed to run by default. Sandboxed extensions run in a protected environment and cannot access other resources or data on the web.</td>
                                    </tr>
                                    <tr>
                                        <td><code>includeTableauBuilt</code>
                                        </td>
                                        <td>(Optional) Boolean. Valid only if <code>allowTrusted </code>is <code>true</code>. When true, extensions built by Tableau are allowed to run by default.</td>
                                    </tr>
                                    <tr>
                                        <td><code>includePartnerBuilt</code>
                                        </td>
                                        <td>(Optional) Boolean. Valid only if <code>allowTrusted </code>is <code>true</code>. When true, extensions built by Tableau's trusted partners are allowed to run by default.</td>
                                    </tr>
                                </tbody>
                            </table>

#### cURL Request Example

`curl --location --request PUT http://MY-SERVER/api/3.30/sites/a946d998-2ead-4894-bb50-1054a91dcab3/settings/extensions " --header "Content-Type: application/xml" --header "X-Tableau-Auth: YqB9_MHoTHO26HGsFBFEBg|bQDOIH4MsqFGvUDYTrRYh633vrZHBt6d|a946d998-2ead-4894-bb50-1054a91dcab3" --data "<tsRequest><extensionsSiteSettings><extensionsEnabled>true</extensionsEnabled><useDefaultSetting>false</useDefaultSetting><safeList><url>http://localhost:9123/Dynamic.html</url><fullDataAllowed>true</fullDataAllowed><promptNeeded>true</promptNeeded></safeList><allowTrusted>true</allowTrusted><includeSandboxed>true</includeSandboxed><includeTableauBuilt>true</includeTableauBuilt><includePartnerBuilt>false</includePartnerBuilt></extensionsSiteSettings></tsRequest>"`

#### Response Code

200

#### Response Body

Copy

```
<tsResponse>  <extensionsSiteSettings>    <extensionsEnabled>true</extensionsEnabled>    <useDefaultSetting>false</useDefaultSetting>    <safeList>      <url>http://localhost:9123/Dynamic.html</url>      <fullDataAllowed>true</fullDataAllowed>      <promptNeeded>true</promptNeeded>    </safeList>    <allowTrusted>true</allowTrusted>    <includeSandboxed>true</includeSandboxed>    <includeTableauBuilt>true</includeTableauBuilt>    <includePartnerBuilt>false</includePartnerBuilt>                                                          </extensionsSiteSettings></tsResponse>
```

Copy

```
{  "extensionsSiteSettings": {    "extensionsEnabled": "true",    "useDefaultSetting": "false",    "safeList": [    {     "url": "http://localhost:9123/Dynamic.html",     "fullDataAllowed": true,     "promptNeeded": true     }    ],   "allowTrusted": true,    "includeSandboxed": true,    "includeTableauBuilt": true,    "includePartnerBuilt": false    }  }}
```

#### Errors

<table class="api-error-table"><colgroup><col class="api-error-table-col-1"> <col class="api-error-table-col-2"> <col class="api-error-table-col-3"> <col></colgroup><tbody><tr><th>HTTP status</th><th><code>error</code> Code</th><th>Condition</th><th>Details</th></tr><tr><td>400</td><td>400000</td><td>Bad Request</td><td>The content of the request body is missing or incomplete, or contains malformed XML.</td></tr><tr><td>401</td><td>401002</td><td>Unauthorized Access</td><td>The authentication token provided in the request header was invalid or has expired.</td></tr><tr><td>403</td><td>403000</td><td>Non-admin access forbidden</td><td>The client attempted to access an API method while signed in as a non-administrator user.</td></tr><tr><td>404</td><td>404000</td><td>Site Not Found</td><td>The site ID in the URI doesn't correspond to an existing site.</td></tr><tr><td>500</td><td>500000</td><td>Internal Server Error</td><td>The request could not be completed.</td></tr></tbody></table>

For more information, see [Handling Errors](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_errors.htm).