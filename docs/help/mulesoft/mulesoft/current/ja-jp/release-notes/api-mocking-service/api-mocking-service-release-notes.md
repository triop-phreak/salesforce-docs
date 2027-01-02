---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 85791283f734d1dd3bbf67821a53d53ec767ccab5daec922054beb0a13915ef3
title: API Mocking Service Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/api-mocking-service/api-mocking-service-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/api-mocking-service/api-mocking-service-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c5e86a520d17a3f0bd8620e4f30933549bb6eb20617846ecfdf223718d6c1da9
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# API Mocking Service Release Notes

## [](#2-71-0)2.71.0

**September 28, 2024**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You now get the correct response when simulating a request on an endpoint.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15150842</p></td>
</tr>
</tbody>
</table>

## [](#2-67-0)2.67.0

**June 24, 2024**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now use PKCE to test API specifications without defining the <code>client_secret</code> field.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15759980</p></td>
</tr>
</tbody>
</table>

## [](#2-65-0)2.65.0

**April 27, 2024**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now change the <code>mime-type</code> without getting an incorrect status code response.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14845230</p></td>
</tr>
</tbody>
</table>

## [](#2-62-0)2.62.0

**February 3, 2024**

### What’s New

- You can now change the server URL without the make public toggle automatically unchecking.
- The `/link` endpoint was replaced by the new `/links` endpoint. For more information, refer to [Mocking Service 2 API Endpoints](https://anypoint.mulesoft.com/exchange/org.mule.examples/mocking-service-2-api/minor/1.3/?status=published).

## [](#2-60-0)2.60.0

**December 9, 2023**

### What’s New

- The mocking service is now permanently enabled and you no longer need to define a mocking service URI in your specifications.
- You can now open your projects without getting a warning to update to remove the mocking service URI.

## [](#2-59-0)2.59.0

**November 11, 2023**

### What’s New

- You can now successfully test dependencies using the Mocking Service.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now use  <code>application/json</code> query parameter when defining a <code>content-type</code> scheme for a multipart/data attribute without getting an error message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13896554</p></td>
</tr>
</tbody>
</table>

## [](#2-58-0)2.58.0

**October 13, 2023**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now see the name of the field that contains multipart data in the error message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13802993</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You now see the correct status codes when using the API Console.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13590915</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now use the <code>cookie</code> query parameter when defining an <code>apiKey</code> security scheme without getting an error message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13602285</p></td>
</tr>
</tbody>
</table>

## [](#2-56-0)2.56.0

**August 19, 2023**

### What’s New

- You can now use the `cookie` query parameter when defining an `apiKey` security scheme.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Now, when defining a URL, the mocking service URL is successfully removed.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13498665</p></td>
</tr>
</tbody>
</table>

## [](#2-54-0)2.54.0

**June 24, 2023**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now successfully use URLs as selected servers without getting an error message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12613109</p></td>
</tr>
</tbody>
</table>

## [](#2-53-0)2.53.0

**May 29, 2023**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The mocking service now displays a 400 bad request error message when you don’t include an authorization header when using the OAuth 2.0 security scheme type.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12740857</p></td>
</tr>
</tbody>
</table>

## [](#2-52-0)2.52.0

**April 29, 2023**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Your session no longer expires with an error when you switch to branches with <code>/</code> in their name.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12708537 / W-12613956 / W-12986979</p></td>
</tr>
</tbody>
</table>

## [](#2-50-0)2.50.0

**March 4, 2023**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Fixed resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now use the <strong>Request access token</strong> button when requesting a token using OAuth 2.0 flow.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12219253</p></td>
</tr>
</tbody>
</table>

## [](#2-47-0)2.47.0

**December 10, 2022**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Fixed resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now use the <code>allOf</code> property on OAS 3.0 APIs without getting an incomplete response.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11491070</p></td>
</tr>
</tbody>
</table>

## [](#2-46-0)2.46.0

**November 12, 2022**

### What’s New

- You now see the correct header values when sending a request.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Fixed resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now successfully send a request with an array with a single string (for example: <code>A12</code>) without getting an error message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11790087</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You now get a response when defining nullable properties in return types.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11789702</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mocking service now automatically generates examples when given a type that only contains optional fields and the MS2-Randomize behavior header is set as <code>true</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11569372</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now successfully send HTTP headers.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11491118</p></td>
</tr>
</tbody>
</table>

## [](#2-45-4)2.45.4

**October 29, 2022**

### [](#new-features)New Features

- Added a security layer to the API console, so that only registered domains are reachable.  
    For more information, see the [Allowlisting Trusted Domains documentation.](https://docs.mulesoft.com/jp/access-management/allowlisting-trusted-domains)

## [](#2-44-0)2.44.0

**September 13, 2022**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now use <code>allOf</code> in OAS 3.0 without getting an empty response.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11491130</p></td>
</tr>
</tbody>
</table>

## [](#2-43-0)2.43.0

**August 20, 2022**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When simulating a Spec API using the Mocking service, you can now add XML tags in JSON string values without them being removed in the response body.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11394026</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When clicking <strong>Request access token</strong>, you can now use the <strong>API is behind a firewall</strong> toggle to set the proxy.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11329433</p></td>
</tr>
</tbody>
</table>

## [](#2-42-0)2.42.0

**July 23, 2022**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When the <strong>API is behind a firewall</strong> option is enabled, the Mocking Service requests no longer route through the proxy.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11240933</p></td>
</tr>
</tbody>
</table>

## [](#2-41-0)2.41.0

**June 25, 2022**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When using the <code>application/json+enhanced+v.10</code> media type, the mocking service now returns a valid response.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11141216</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Trying to retrieve a PDF file no longer returns the encoded content of the file.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10747573</p></td>
</tr>
</tbody>
</table>

## [](#2-40-0)2.40.0

**May 28, 2022**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When you test an API that has main and nested fragments that are Exchange dependencies, the mocking service now returns valid responses for <code>PUT</code> and <code>PATCH</code> methods.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10673086</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When you use <code>allOf</code> in the definition to define type inheritance in OAS 3.0 APIs, the mocking service now returns a valid response.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10803321</p></td>
</tr>
</tbody>
</table>

## [](#2-39-0)2.39.0

**April 30, 2022**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The mocking service now properly handles a zero value in <code>queryParameter</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10764024</p></td>
</tr>
</tbody>
</table>

## [](#2-38-0)2.38.0

**April 2, 2022**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The mocking service now properly renders examples in OAS 3.0 that use the <code>AllOf</code> property.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10647695</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The web UI no longer collapses when the mocking service expiration date is deleted.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10819894</p></td>
</tr>
</tbody>
</table>

## [](#2-37-0)2.37.0

**March 5, 2022**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoints are now properly parsed for RAML specifications that were created from OAS specifications that have path parameters.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10647958</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RAML maximum value validation for <code>type: integer</code> in <code>application/xml</code> no longer fails with <code>REQUEST_VALIDATION_ERROR</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10647957</p></td>
</tr>
</tbody>
</table>

## [](#2-36-0)2.36.0

**February 5, 2022**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">If a resource name contains an unsupported character such as <code>$</code>, an accurate error message is shown.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-23187</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When an OAS API specification is tested, the mocking service now handles the header correctly by accepting the value of the header name rather than the header name itself.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-23664</p></td>
</tr>
</tbody>
</table>

## [](#2-35-0)2.35.0

**January 8, 2022**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Defining identical paths for the endpoint and <code>baseUri</code> parameters no longer results in <code>400 Bad Request - INVALID_PARAMETER - Could not apply any validation</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-23447</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Update Specification</strong> dialog now correctly shows when opening OAS 3.0 specifications that contain a v1 server URL. Afterward, clicking the <strong>Update now</strong> option deletes the server URL from the specification.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MSERV-1172</p></td>
</tr>
</tbody>
</table>

## [](#2-32-0)2.32.0

**October 16, 2021**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Headers defined as <code>required</code> are now correctly validated in API Console.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-22132</p></td>
</tr>
</tbody>
</table>

## [](#2-31-0)2.31.0

**September 18, 2021**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Publishing a RAML asset to Exchange and calling the asset’s endpoint via the mocking service no longer results in a <code>RESOURCE_NOT_FOUND</code> error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-21215</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RAML 0.8 API specifications containing URI parameters no longer result in the following parsing error:</p>
<p class="tableblock"><code>
{"code":"COULD_NOT_PARSE_PARAMETERS","message":"The resource was found but an error happened when parsing the parameters sent."}
</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MSERV-1271</p></td>
</tr>
</tbody>
</table>

## [](#2-30-0)2.30.0

**August 21, 2021**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The mocking service now correctly renders examples when the OAS 3 <code>nullable</code> attribute is set to <code>true</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-21983</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">In API Console, a toggle now enables you to select between query parameters that use the <code>OR</code> operation.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-21709</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The mocking service no longer incorrectly returns <code>400 - Bad Request</code> when <code>content-type</code> is omitted.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-20620</p></td>
</tr>
</tbody>
</table>

## [](#2-29-0)2.29.0

**July 24, 2021**

### [](#fixed-issues-26)Fixed Issues

- Request URLs that included RAML `baseUriParameters` with a value of `/v1` resulted in the following error:
    
    Status Code: 404 Not Found

## [](#2-28-0)2.28.0

**June 26, 2021**

### [](#fixed-issues-27)Fixed Issues

- When using the mocking function for an OAS 3 API array object, the response contained extra brackets in the array object. The response now returns array objects with the correct number of brackets.

- The mocking service responded with an empty payload when a union type was defined as the response in an endpoint condition. The response now contains the correct payload.
    
    For example, the following RAML snippet would return an empty payload:
    
    responses:
           200:
            body:
              application/json:
                type: test1Response | test2Response
    
    Now, the payload is not empty and contains the union of the two responses.

## [](#2-26-0)2.26.0

**May 1, 2021**

### [](#new-feature)New Feature

- The mocking service now supports template URIs.
    
    A _template URI_ is a URI parameter enclosed in curly brackets inside a relative URI of a resource.
    
    The following RAML snippet demonstrates using a reserved expansion template URI (callout 1). The addition operator (`+`) allows for expanded values that include reserved URI characters.
    
    #%RAML 1.0
    title: reserved expansion
    mediaType: application/json
    
    /reserved/{+hello}: **(1)**
      get:
         responses:
           200:
            body:
               application/json:
                 type: object
                 properties:
                   type: string
                 example:
                   type: hello
    
    Similarly, the following RAML snippet demonstrates using a fragment expansion template URI (callout 2). The crosshatch (`#`) operator allows for expanded values that include fragment identifiers.
    
    #%RAML 1.0
    title: fragment expansion
    mediaType: application/json
    
    /fragment/{#hello}: **(2)**
      get:
         responses:
           200:
            body:
               application/json:
                 type: object
                 properties:
                   type: string
                 example:
                   type: hello
    
    For additional information on using reserved expansion and fragment expansion to resolve URI templates, refer to RFC 6570.

### [](#fixed-issues-28)Fixed Issues

- The mocking service returned `HTTP 400 - INVALID_PARAMETER` in scenarios such as the following.
    
    An `example_code` parameter was defined with the `^\d{2}$` pattern:
    
    uriParameters:
      example\_code:
        type: string
        pattern: ^\\d{2}$
    
    Specifying `12` as the value of `example_code` and sending a request to the mocking service resulted in:
    
    {
      "code": "INVALID\_PARAMETER",
      "message": "Could not apply any validation"
    }
    
    The mocking service now returns the correct `200 OK` status code.

## [](#2-25-0)2.25.0

**April 3, 2021**

### [](#fixed-issues-29)Fixed Issues

- Sending payloads with characters after the end tag of a JSON array resulted in no parsing errors.
    
    The mocking service now returns:
    
    HTTP 400 - Bad Request

- The mocking service returned an empty response if the response content type was `application/vnd.api+json`.
    
    The response now includes the body payload as defined in the example node.

- Requests with a required string type parameter could include a zero-length string for the parameter. These requests resulted in errors.
    
    The mocking service now displays the following warning when sending requests with empty strings:
    
    Value is required but currently empty
    
    Instead of sending an empty string, you can disable a parameter, which causes the mocking service to return an expected `400 - Bad Request` response. To enable or disable a parameter, toggle the button next to the parameter’s text field.

- The mocking service detected incorrect endpoints when the endpoints were defined with a trailing `/`, as demonstrated in the following example:
    
    /messaging/v1/email/definitions/
    /messaging/v1/email/definitions/{definitionKey}/

## [](#2-24-0)2.24.0

**March 6, 2021**

### [](#fixed-issues-30)Fixed Issues

- Calling the mocking service with a value whose size was greater than 16 (the maximum) incorrectly resulted in a status code of `200 OK`.
    
    The following is now returned:
    
    {"code": "REQUEST\_VALIDATION\_ERROR","message": "Invalid schema for content type application/json. Errors: /16digits 10000000000000000 is not less or equal to 1.0E16. "}

## [](#2-23-0)2.23.0

**February 6, 2021**

### [](#fixed-issues-31)Fixed Issues

- Accessing endpoints with numerous nested resources resulted in the following `400 Bad Request` error:
    
    {
      "code": "INVALID\_PARAMETER",
      "message": "Could not apply any validation"
    }

- Under **Mocking Service Configuration**, toggling the **Make Public** button (creating or deleting a Public Mocking Service Link) was not output to the audit logs.

- Enabling the **Set expiration date for public link** checkbox option (under **Mocking Service Configuration**) caused the following error:
    
    Status Code: 404 Not Found

- An API that redirected could have forwarded the request (including the authentication header) to a malicious server. To prevent attacks, the mocking service no longer redirects to the URL indicated in the `Location` header.
    
    The following `302 Found` message is now displayed:
    
    Details are not exposed due to browser security policies.

## [](#2-20-0)2.20.0

**November 14, 2020**

### [](#new-feature-2)New Feature

- The mocking service now runs automatically and no longer needs to be enabled. When you open an existing API specification or fragment, API Designer safely removes the baseURI property from your specification since this property is no longer needed. API Designer now allows you to create a public link that you can share with users outside of Anypoint Platform.

## [](#2-19-0)2.19.0

**October 29, 2020**

- Added support for the MS2-Example behavioral headers. MS2-Example allows you to choose a specific response example if your endpoint defines more than one example for the same status code.

- Fixed an issue in the mocking service where URI parameters were not working correctly in RAML.

## [](#2-18-0)2.18.0

**September 19, 2020**

This release includes one fix: the mocking service could parse query strings incorrectly.

## [](#2-17-0)2.17.0

**August 22, 2020**

This release includes this fix: the mocking service could, in some cases, treat optional headers as required parameters.

## [](#2-16-0)2.16.0

**July 25, 2020**

- If an API specification written in OAS 3.0 uses an OAuth 2.0 security scheme, the mocking service requires an authorization header in each request.
    
    If a request does not include an authorization header, the mocking service returns this error message:

"code": "REQUEST\_VALIDATION\_ERROR",
"message": "Error validating Oauth 2.0 Flows. Required header Authorization is missing."

- The MS2-Delay behavioral header now takes a maximum value of 10000 milliseconds (ms), and now follows this behavior:
    
    - If the value is set to fewer than 10000 ms, the mocking service adds a delay of ~5000 ms.
    - If the value is set to more than 10000 ms, the mocking service adds a delay of ~10000 ms.
    
    Examples:
    
    - If the value is set to a range of 5000 - 9000 ms, the mocking service adds a delay of ~5000 - ~9000 ms.
    - If the value is set to a range of 9000 - 20000 ms, the mocking service adds a delay of ~9000 - ~10000 ms.
    - If the value is set to a range of 20000 - 30000 ms, the mocking service returns this error message:

{
  "code": "INVALID\_HEADER\_VALUE",
  "message": "Invalid value for header MS2-Delay. Requested range is higher than the max value allowed: 10000 ms"
}

## [](#2-15-0)2.15.0

**June 27, 2020**

This release includes minor bug fixes.

## [](#2-14-0)2.14.0

**May 30, 2020**

This release includes minor bug fixes.

## [](#2-13-0)2.13.0

**May 2, 2020**

- The mocking service returned an `Invalid schema for content type application/xml` error message for POST methods when these two conditions were met:
    
    - The value for a string in the request matched a regex pattern.
    - The media type for the specification was `application/xml`.
    
    For example, mocking a POST request for the following specification would cause the error:
    
    +
    
    #%RAML 1.0
    title: Regex-Test
    
    mediaType: application/xml
    types:
      xml:
        properties:
          zip:
            type: string
            pattern: (\\d{5})
    /test:
      post:
        body:
          application/xml:
            type: xml
        responses:
          200:

- The mocking service would fail to start if a project contained any files with filenames that contained characters not allowed in URLs.

- The mocking service was not validating file types when files in mock POST requests were uploaded.

- The mocking service returned an `Invalid schema for content type application/xml` message when an enum was used in POST requests for which the response body was declared as `application/xml`.

- The mocking service returned an `Invalid schema for content type text/xml` message when the content type for an XSD file in the body of a POST request was declared as `text/xml`.

## [](#2-12-0)2.12.0

**April 4, 2020**

- The mocking service returned the wrong example in cases such as the following: in an API specification written in RAML, a type is defined with an example, but a response that uses the type overrides the example with an `!include` directive. Rather than use the included example in the response, the mocking service used the example from the type definition.
    
    For example, the following simple specification defines the type `ExampleRoot`. The definition includes the example `Internal Example`. For the endpoint `/tmp`, the specification defines a response that uses `ExampleRoot`, but provides a different example, which is referred to with an `!include` directive.
    
    #%RAML 1.0
    title: Example API with types and resources to showcase how examples look.
    mediaType:
     - application/json
    types:
      ExampleRoot:
        properties:
          string:
            type: string
            example: Internal Example
    /foo/example:
      get:
        responses:
          200:
            body:
              type: ExampleRoot
    /tmp:
      get:
        responses:
          200:
            body:
              type: ExampleRoot
              examples: !include external-example.raml
    
    If a request was made on `/tmp` before the fix, the response that the mocking service sent incorrectly contained `Internal Example` as the example for `ExampleRoot`.
- The mocking service was not validating an example-array header that was of `type: string` and not an array. Now, you can use valid strings in these headers.

## [](#2-11-0)2.11.0

- March 7, 2020\*

This release of the mocking service fixes the following issues:

- The mocking service was not validating DataType fragments that were referenced by a Library fragment that was in trun referenced by the root file in an API-specification project.
- The mocking service did not return an error message if a required query parameter was missing or the value was empty.
- In a particular case, the mocking service was not returning an example in responses, even though the example was defined.
- It was not possible to import an XSD schema into API Designer in Anypoint Design Center through the mocking service.
    
    The mocking service failed with the message `Invalid schema for content type application/xml. Errors: key not found: [http://www.w3.org/2001/xml.xsd](http://www.w3.org/2001/xml.xsd).`

## [](#2-9-0)2.9.0

**January 11, 2020**

This release of the mocking service fixes the following issues.

- If you set the authentication type to "Client Credentials" and then set a scope, the scope was not saved.
- The mocking service returned empty responses instead of expected JSON responses in some cases, both in API Designer and in Exchange.

- When the mocking service validated XML against an XSD schema that imported a namespace, it returned the following error message: `Invalid schema for content type application/xml. Errors: URI has an authority component.`.

- XML payloads in requests were not considered valid when a Union data type was used for XML schemas.

- When the behavioral header MS2-Status-Code was used and set to `400`, the mocking service returned the example that was defined for status code 200.

- In API Console, the names of query parameters were being populated from parameter identifiers in parameter definitions, not from the parameter names. This problem occurred for API specifications written in OAS 2.0.

### [](#deprecation-of-version-1-of-the-mocking-service)Deprecation of Version 1 of the Mocking Service

As of December 1, 2019, Version 1 of the mocking service is deprecated. MuleSoft recommends that you upgrade your API-specification projects in API Designer to use Version 2 of the mocking service.

You can continue to use Version 1 until February 1, 2020. By default, however, Version 1 now returns the following response to every request:

Status Code: 410 Gone
Response headers:
   deprecation: date="Fri, 29 Nov 2019 23:59:59 GMT"
   link: https://docs.mulesoft.com/design-center/design-migrating-ms

For Version 1 to respond with a status code that is defined in an API specification, you must add the following header to requests:

name: x-deprecation-acknowledgement
value: I understand that version 1 of the mocking service is deprecated and that I need to upgrade before February 1, 2020.

Here is an example of this header used in a specification that is written in RAML:

#%RAML 1.0
baseUri: https://mocksvc.devx.anypoint.mulesoft.com/mocks/d25ddb9c-ad20-4e80-af96-60217cc9f0b6/
version: v1
title: MS-TEST

/test:
  get:
    headers:
      x-deprecation-acknowledgement:
        type: string
        required: false
        example: I understand that version 1 of the mocking service is deprecated and that I need to upgrade before February 1, 2020.
      Cache-Control:
        type: string
        required: true
        example: no-cache

    responses:
      200:
        body:
          application/json:
            example:
              "OK"

## [](#2-6-0)2.6.0

**October 5, 2019**

DateTime elements appeared with null values in responses from the mocking service, even when API specifications provided example responses that contained values for these elements.

## [](#2-5-0)2.5.0

**September 7, 2019**

### [](#announcement)Announcement

Version 2 of the mocking service is replacing Version 1. You must migrate any API-specification project that meets _both_ of these conditions:

- The mocking service was switched on for the project before January 10, 2019.
- The mocking service has been running continuously since it was switched on.

#### [](#dates-for-the-deprecation-and-end-of-life-of-version-1)Dates for the Deprecation and End of Life of Version 1

- **On November 29, 2019**, Version 1 of the mocking service will be deprecated. Starting on that date, third-party tools must include this header in requests that they send to the mocking service to test endpoints in API specifications being developed in API Designer:
    
    `x-deprecation-acknowledgement`
    
    The header must have this value:
    
    `I understand that version 1 of the mocking service is deprecated and that I need to upgrade before February 1, 2020.`
- **Starting February 1, 2020**, Version 1 of the mocking service will no longer send responses to requests. If you have not migrated your projects to use Version 2 of the mocking service by this date, the mocking service will return the HTTP status code 301 and provide a link to this document.

### [](#new-feature-3)New Feature

The new behavioral header `MS2-Status-Code-Selection` gives you two options for controlling how the mocking service selects a status code for responses to requests. See [Add Behavioral Headers to Simulated API Calls](https://docs.mulesoft.com/design-center/apid-behavioral-headers) for details.

## [](#2-4-0)2.4.0

**August 10, 2019**

This release includes minor bug fixes.

## [](#2-3-0)2.3.0

**July 13, 2019**

### [](#fixed-issues-32)Fixed Issues

- Executing the Get command in RAML produces an empty response in the example data.

- Request and response are not showing up in the mocking service.

## [](#2-2-0)2.2.0

**June 15, 2019**

This release contains one new feature and two fixes.

### [](#new-feature-4)New Feature

- Use behavioral headers with the mocking service to modify in various ways how the mocking service behaves. See [Add Behavioral Headers to Simulated API Calls](https://docs.mulesoft.com/design-center/apid-behavioral-headers).
- Now, the mocking service supports XML serialization facets, such as `wrapped`, `attribute`, and `name`, when generating an XML response that is based on a RAML example.

### [](#fixed-issues-33)Fixed Issues

- The mocking service included invalid tags in returned XML when the data type contained an array.
- The mocking service converted null values to string "null" values.

## [](#2-1-8)2.1.8

**May 18, 2019**

- The API Console and the mocking service were adding invalid tags to XML examples.
- Though multiple examples were defined for an endpoint, the mocking service always used the same example, rather than randomly selecting one to use.
- When an OAS API specification did not define any consuming media type for a specific endpoint, the mocking service failed.

## [](#2-1-0)2.1.0

**February 23, 2019**

The following issues were resolved in this release: \* For an API specification written in RAML, the mocking service returned content that was in YAML, although the returned content should have been in XML. \* The mocking service returned a misleading error message when `baseURI` was invalid.

## [](#2-1-0-2)2.1.0

**January 10, 2019**

The following issues were resolved in this release:

- \[SE-8276\] - Issues with Design Center
- \[SE-8614\] - Request header 'Accept' failing when application/xml is present before application/json
- \[SE-8666\] - Mocking service for OAuth 2.0 requires users to provide both authorization header and access token
- \[SE-8745\] - Mocking service required parameters are allowed to be left out
- \[SE-8790\] - Mocking Server Validation on Message Body
- \[SE-8999\] - RAML in Design Center: Unexpected token A in JSON at position 1
- \[SE-9588\] - Mock Service returns 404 for paths with hyphens in 3rd level resource name
- \[SE-9830\] - Mock service api always return 400
- \[SE-9990\] - JSON Schema defined inline in Design Center RAML gives error, OK on Studio
- \[SE-10045\] - Incorrect Datetime-only format error when trying on mocking service from design center
- \[SE-10194\] - RAML issue with optional enum type headers
- \[SE-10222\] - additionalProperties=false in RAML are ignored by Design Center and exchange Mocking services.

## [](#1-1-11)1.1.11

**August 21, 2018**

This release fixes the following issue:

- The mocking service did not return messages for the 400 response in the correct styling.

## [](#1-1-10)1.1.10

**June 30, 2018**

This release fixes the following issue:

- TLS 1.0 and 1.1 were still supported. Now, only 1.2 is supported.

## [](#1-1-9)1.1.9

**May 19, 2018**

The parser is now at version 1.1.42.

## [](#1-1-8)1.1.8

**April 21, 2018**

- Invoking a resource that required the `uriParameter` (e.g., “/main/{attname}”) returned the example response for root instead of the defined example.
- Invoking a resource that required a `uriParameter` and then using the example parameter in a GET or PUT method resulted in a response containing the complete API specification.

## [](#1-1-7)1.1.7

**March 24, 2018**

This release bumps the parser and includes bug fixes.

### [](#improvements)Improvements

Bumped parser to 1.1.41.

### [](#fixed-issues-34)Fixed Issues

- Parsing no longer returns an Error for XML and Schema valid.
- Fixed an issue with getting validation errors while building RAML for XML with Attributes and Inner text.
- Fixed an issue that prevented some methods that return an Array from correctly showing the response example.

## [](#1-1-6)1.1.6

**February 24, 2018**

This release fixes several bugs.

### [](#fixed-issues-35)Fixed Issues

- A problem that prevented validation datetime query parameters with format RFC3339.
- The issue causing RAML with a null response to return "message": in the HTTP response with 0 length.
- The `multipleOf` facet validation issue.

## [](#1-1-5)1.1.5

**January 13, 2018**

This release resolves a few issues:

### [](#resolved-issues)Resolved Issues

- Fixed a problem related to a URI parameter name containing a hyphen (-) character.
- Fixed an issue with making a request that has a empty body of type application/json.
- Fixed a bug that returned a 400 "body: unknown type any" when using a body with an example that has no type definition.

## [](#1-1-4)1.1.4

**December 16, 2017**

This release introduces the following improvements and resolved issues:

### [](#improvements-2)Improvements

- Using the mocking service from a proxy application overrides the mocking service of the API itself.
- The Authorization header check for path simulation has been removed.
- When you don’t specify the main example for a DataType, the mocking service provides the examples defined for each property.

### [](#resolved-issues-2)Resolved Issues

- Using a proxy application, the mocking service now validates the Body of the method when you try to POST it.
- Using a base URI ending with / no longer causes a 404 error.
- The mocking service now recognizes object type as an enum in a URI parameter.
- Enforcement of a required data type has been fixed. An absent data type or one that does not include all required fields is rejected.
- The problem related to using the RAML anonymous security scheme has been fixed.

## [](#1-1-3)1.1.3

**October 21, 2017**

This release focuses on bug fixes.

### [](#improvements-3)Improvements

- Enhanced the Mocking Server to respond with random examples if more than one is available.
- A successful mock creation POST request now returns a 201 response status code instead of 200.

### [](#resolved-issues-3)Resolved Issues

Fixed to work properly when the RAML has URI parameters.

## [](#1-1-2)1.1.2

**August 26, 2017**

This release focuses on bug fixes.

### [](#resolved-issues-4)Resolved Issues

- Examples defined in datatypes were not displayed properly.
- Mocking server was returning 404 for calls with query parameters.

## [](#1-1-1)1.1.1

**July 15, 2017**

This release focuses on bug fixes and closing gaps for RAML 1.0 support.

### [](#resolved-issues-5)Resolved Issues

Fixed an issue preventing API Notebook text from expanding properly.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)