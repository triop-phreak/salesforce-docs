---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5b21efefb837e7d1e364ebeb8e4ce6c2593a5ffdefe3dc0f80412f65f1dda772
title: Anypoint DataGraph Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/datagraph/anypoint-datagraph-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/datagraph/anypoint-datagraph-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4d1a489706f706d1cc7984679e8a097fd8a5eb94a3976a5a42f546d2075b21cd
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint DataGraph Release Notes

## [](#january-24-2024)January 24, 2024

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
<td class="tableblock halign-left valign-top"><p class="tableblock">The user-defined mapping between source fields and target fields is now adhered to when using links with compound keys (keys with more than one value).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14695101</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Customizations for types and methods are renamed correctly regardless of their order.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14712796</p></td>
</tr>
</tbody>
</table>

## [](#november-8-2023)November 8, 2023

### What’s New

- The DataGraph widget is removed from the Anypoint Platform landing page.
- Output, error handling, and performance are improved for the `Delete Source` implementation.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Orphan deployments no longer remain when an environment is deleted.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13798949</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The user’s role validation is now added to the <code>API Scaling</code> endpoints.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14397779</p></td>
</tr>
</tbody>
</table>

## [](#july-20-2023)July 20, 2023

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Capacity update (Scaling API calls) functionality now works correctly for every scenario (including corner cases).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12778347, W-13579357</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>insufficient capacity</code> warning is now displayed under the right circumstances.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11026609</p></td>
</tr>
</tbody>
</table>

## [](#june-27-2023)June 27, 2023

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
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now disable collaboration on a Level-1 object type that contains a linked field.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11485830</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The custom memory threshold check is now disabled to prevent false positive HTTP 429 errors.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13157746</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When you make any change in DataGraph, the redeploy is now performed with the correct worker and vCore values.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13562746</p></td>
</tr>
</tbody>
</table>

## [](#april-27-2023)April 27, 2023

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Users with the contributor role can no longer add or edit Exchange assets fields and descriptions.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11604013</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now enable <code>Collaboration</code> on <code>Level 1</code> object types that are returned as a single object by a <code>query method</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11501282</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now run operations through the UI after configuring a load balancer with the CLI.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11825355</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When multiple APIs are created in API Manager, the deploy service now selects the correct API.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11909192</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">vCores are now freed up when an environment or organization is deleted.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12204967</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now serialize the model successfully when an object is not present in the dialect cache.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12212178</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The path for a single-source API in the UI is now <code>API list / &lt;Source API Name&gt;</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12248127</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When adding or upgrading sources through the CLI, additional validations now prevent merge conflicts.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12166528</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Error logging now includes improvements to facilitate diagnosis.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12399713</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Case management of the <code>PassThrough</code> authentication functionality now works correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12415120</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound and outbound throttling strategy is now improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12411841, W-12513865</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Link fields no longer incorrectly appear as candidates for primary keys.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12482623</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Customer-facing application log functionality now includes fixes and improvements.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12451404, W-11586988</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When sent as part of the request, the <code>x-correlation-id</code> header handling is now improved to avoid duplicated headers.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12068923</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The DataGraph editor now recovers and displays correctly when the DataGraph model fails.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12451137</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The DataGraph application version is updated to take advantage of the latest fixes and functionalities of Mule runtime engine.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12697790, W-12696055</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The DataGraph UI now uses system fonts, which improves legibility, adds native support for localization and character subsets at the operating-system level, and increases performance because the browser no longer has to download custom fonts.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12705930, W-12695274</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataGraph policies selection is now retained on schema update.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11461565</p></td>
</tr>
</tbody>
</table>

## [](#november-3-2022)November 3, 2022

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Links and merges now display correctly when the source APIs are added through the CLI or the UI.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11899204, W-11234435</p></td>
</tr>
</tbody>
</table>

## [](#september-26-2022)September 26, 2022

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Using the DataGraph CLI <code>datagraph load-balancer-config add</code> command, you can now add a load balancer for a DataGraph application.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11584882, W-11637288</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>datagraph load-balancer-config</code> describe command now displays a table containing DLBs for Datagraph application.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11637288, W-11586296</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>datagraph load-balancer-config remove</code> command now points to the correct endpoint.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11586296</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The CLI now correctly displays command error responses.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11741214</p></td>
</tr>
</tbody>
</table>

## [](#july-29-2022)July 29, 2022

### What’s New

- You can now use the DataGraph best practices ruleset in API Designer to help you ensure your API project adheres to DataGraph best practices. The ruleset is a collection of governance rules you can add as a dependency to any API project you want to use in DataGraph. See [the documentation](https://docs.mulesoft.com/jp/datagraph/ruleset) for more details.
- This release increases the timeout per API call.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">When editing an API, the <strong>Apply Changes</strong> button is enabled only when there are changes to be saved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11093376</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Source APIs with unions in the RAML are now transformed into the correct GraphQL type.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11350037</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Auto generated types are now aligned with RAML definition.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10916247</p></td>
</tr>
</tbody>
</table>

## [](#june-1-2022)June 1, 2022

### What’s New

- You can use the `datagraph` commands on version 3.x of the Anypoint CLI to add and edit API sources in DataGraph. To do so, you must first add the appropriate DataGraph API extensions to the API sources. See [Using Anypoint Platform DataGraph CLI and API Extensions](https://docs.mulesoft.com/jp/datagraph/overview-cli-extensions) for more information.
- You can now download diagnostic data from the **List of APIs added** page in DataGraph. See [Download Diagnostic Data](https://docs.mulesoft.com/jp/datagraph/retrieve-unified-schema#download-diagnostic-data) for instructions.
- This release contains accessibility improvements in the UI, including the addition of alternative texts for images and alternative visual and non-visual indicators. This release also adds improvements to ensure that the product is operable with the keyboard.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">When changing the API URL without applying changes, navigation to the <strong>API Details</strong> page now works as expected.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10704011</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deployments no longer fail with a <code>The application name is already used by other application</code> error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10678209</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">This release improves deployment error handling for expired accounts.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11043255</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">If a call to API Manager returns a new policy that is not compatible, the deployment now works as expected.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11043253</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now add OAuth protected APIs with non-TLS endpoints to the unified schema.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10696989</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API updates no longer fail with a HTTP 400 error when the API version is missing.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11138046</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataGraph now aborts deployments if the deployment environment does not exist.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11017379</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A job that deletes organizations and environments no longer fails with a connection timeout when calling DataGraph core services.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11173125</p></td>
</tr>
</tbody>
</table>

## [](#april-18-2022)April 18, 2022

### What’s New

- After you’ve added an API schema to DataGraph, you can now update the version of the API source any time you like. Refer to [Update an API Version](https://docs.mulesoft.com/jp/datagraph/add-api-to-unified-schema#upate-an-api-version).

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
<td class="tableblock halign-left valign-top"><p class="tableblock">DataGraph now mentions composite keys in UI messaging when you enable collaboration on an object type.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10739624</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When configuring security, keystore state is persisted as expected.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10883804</p></td>
</tr>
</tbody>
</table>

## [](#march-21-2022)March 21, 2022

### What’s New

- DataGraph now supports GraphQL mutations and input types. See [Mutations and Input Types](https://docs.mulesoft.com/jp/datagraph/schemas#mutations-and-input-types) and [Write a Mutation](https://docs.mulesoft.com/jp/datagraph/write-queries-tutorial#write-a-mutation) for more information.
- DataGraph now supports automatic persisted queries and query syncing from DataGraph to content delivery networks (CDNs). See [Using Persisted Queries and CDNs](https://docs.mulesoft.com/jp/datagraph/configure-apq-cdn) for instructions.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">DataGraph now displays an error message when you try to use special characters in a field name.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10594175</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataGraph now validates GraphQL allowed characters.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10594134</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">This release includes improvements in deployment error handling.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10594133</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataGraph now sends the certificate authority (CA) as a truststore.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10735331</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">This release includes new supported scenarios for hiding fields and methods.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10746617</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">This release includes improvements in collaboration functionality.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10674744, W-10660008</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">All re-nameable fields now contain tooltips.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10758463</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Pass-through authentication now accepts default values as valid.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10810657</p></td>
</tr>
</tbody>
</table>

## [](#february-14-2022)February 14, 2022

### What’s New

- DataGraph now supports authentication with OAuth 2.0 Client Credentials. See [Supported Authentication Methods](https://docs.mulesoft.com/jp/datagraph/security#supported-authentication-methods).
- DataGraph now supports mutual authentication (mTLS) to ensure that DataGraph and the underlying APIs in your unified schema can create secure, verified connections. See [Configuring Mutual Authentication in DataGraph](https://docs.mulesoft.com/jp/datagraph/security#configuring-mutual-authentication-in-datagraph).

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Revised the product language in DataGraph repositories for inclusivity.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10594346</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deployments no longer fail with unexpected HTTP 500 errors or other error types.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10594316, W-10594447</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The DataGraph Federation service no longer fails with HTTP 500 errors on deployment startups.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10594266</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Improved error handling for API requests when grant types are not provided.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10594195</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When new applications are created, DataGraph now handles naming conflicts correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10594270</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Users with an Organization Owner role now have permissions to access the availability endpoint.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10594274</p></td>
</tr>
</tbody>
</table>

## [](#december-13-2021)December 13, 2021

### What’s New

- DataGraph now supports query methods that use composite keys.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed an issue in which an attacker could inject HTML in the SLA approval email template.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3763</p></td>
</tr>
</tbody>
</table>

## [](#december-6-2021)December 6, 2021

### What’s New

- When you add or edit an API in DataGraph, the status update is improved to show the progress of the update.
- This DataGraph release contains accessibility improvements in the UI, including changes to color contrast and the addition of landmarks, labels, alt text, and accessible names.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">When you deploy changes, the status update component now works as intended and no longer shows out-of-date changes.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3836</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">If you edit the authentication method for an API, the UI now enables the <strong>Save</strong> button.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3856</p></td>
</tr>
</tbody>
</table>

## [](#october-2021)October 2021

### What’s New

- DataGraph now supports pass-through authentication. Refer to [Supported Authentication Methods](https://docs.mulesoft.com/jp/datagraph/security) for details.
- DataGraph provides you the option to configure the number of API calls permitted for a unified schema. Increasing or decreasing API calls enables you to process higher workloads and optimize your consumption when needed. Refer to [API Call Scaling in Anypoint DataGraph](https://docs.mulesoft.com/jp/datagraph/api-call-scaling) for instructions.
- The query editor contains a new actions menu for accessing response logs, query traces, and sharing the endpoint for a unified schema, as well as a button to prettify queries.
- This update includes improved error handling. See [Exception While Fetching Data Error](https://docs.mulesoft.com/jp/datagraph/troubleshoot-schemas-queries#exception-while-fetching-data-error) for details.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">When merging types, the preview images now display correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3755</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When promoting an API, you can choose Sandbox and Production environments only.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3733</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Users with DataGraph Admin and Organization permissions have access to retry a deployment after adding vCores.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3683</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">This release contains error handling improvements when switching between environments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3677</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">This release contains error handling improvements when a user without permissions navigates to DataGraph.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3599</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Button icons now display correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3656</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The query editor autocomplete shortcut help text is now compliant with Mac and Windows.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3565</p></td>
</tr>
</tbody>
</table>

## [](#september-2021)September 2021

### What’s New

- DataGraph automatically updates all applications to use the latest runtime.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">If you have configured no policies in API Manager, the schema explorer now loads successfully.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3563</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When scrolling on the <strong>Edit Link</strong> page, the header remains fixed as intended.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3448</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">If you delete an asset in Exchange and then re-publish it with the same version, DataGraph now updates the API’s schema.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3264</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">If you try to add a new API with the same <code>GroupId</code> and <code>AssetId</code> as another API, DataGraph displays an <code>API Already exists</code> error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-2681</p></td>
</tr>
</tbody>
</table>

## [](#august-2021)August 2021

### What’s New

- Anypoint DataGraph now enables you to track metrics so you’re always aware of your usage relative to the limits specified for your business groups. Use these metrics to track the total number of downstream API calls made for each of the environments in which you’ve deployed a unified schema.
    
    Refer to [Track Usage Metrics for Anypoint Datagraph](https://docs.mulesoft.com/jp/datagraph/usage-metrics) for more information.
- DataGraph now indicates API and unified schema modification dates:
    
    - The DataGraph overview page shows when the unified schema was last updated. (Not available to users with the consumer or operator permissions.)
    - The **List of APIs added** page shows when an API was added.
    - The **API details** page shows when an API was added and last modified.
- You can now download a copy of the unified schema directly from the DataGraph query editor.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">When resizing the <strong>Edit method settings</strong> pane, the child elements now display inside the container.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3238</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When searching logs, date ranges are validated.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3032</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">If you click the <strong>Last hour</strong> filter, logs no longer disappear.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3272</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When editing an API schema in a Firefox browser, filtering now works as intended.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3411</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now edit API URLs after adding an API to the unified schema.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3408</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Add link</strong> button no longer remains enabled after hiding a type.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-2220</p></td>
</tr>
</tbody>
</table>

## [](#july-2021)July 2021

### [](#whats-new-12)What’s New

- The Anypoint DataGraph UI now raises error messages if you haven’t allocated the correct number of vCores to the environment in which you’re attempting to add an API. The UI enables you to reapply the same changes after allocating the correct number of vCores.
- Anypoint DataGraph now supports Union type discriminators.

### [](#fixed-issues-17)Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">Number</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When scrolling in the unified schema, the screen no longer abruptly scrolls up and down.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3504</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint DataGraph now correctly throws HTTP 405 errors for non-supported methods instead of HTTP 500 errors.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3476</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">If a call to API Manager fails with a <code>ReadTimeout</code> error, the API deployment process now stops.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3468</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The scroll button on query tracing now works as expected.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3427</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Error messages no longer reveal backend implementation data.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AQ-3423, AQ-3400</p></td>
</tr>
</tbody>
</table>

## [](#june-2021)June 2021

MuleSoft announces the release of Anypoint DataGraph.

Anypoint DataGraph enables you to leverage the existing capabilities of your application network by unifying all your existing data in a unified schema to create new connected experiences.

Using Anypoint DataGraph, you can:

- Dynamically query data from a unified schema that runs as a single SaaS GraphQL endpoint
- Explore data from your application network from a single UI
- Discover, reuse, and serve information from your application network without writing new code

To learn more about Anypoint DataGraph, see the [Anypoint DataGraph overview](https://docs.mulesoft.com/jp/datagraph/).

## [](#see-also)See Also

- [Anypoint DataGraph のトラブルシューティング](https://docs.mulesoft.com/jp/datagraph/troubleshoot-schemas-queries)
- [Known Issues](https://help.salesforce.com/s/issues)