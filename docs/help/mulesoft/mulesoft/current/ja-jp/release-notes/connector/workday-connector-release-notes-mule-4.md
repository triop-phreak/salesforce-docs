---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 94415f978c199796289afa6343854aa1cd562f6f1f023bfd492ca99f5e52d660
title: Workday Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/workday-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/workday-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e9fbb2a6f292ea6a9f356d9e278fbb97152aab66ad41103b0101c7251e84b19b
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Workday Connector Release Notes

Support Category: [Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Workday is a software as a service (SaaS) solution developed by Workday comprising of a set of management applications that cover areas such as human resources management, staffing, recruiting, and performance management. Workday Connector requires an Enterprise license.

Guide: [Workday Connector](https://docs.mulesoft.com/workday-connector/latest/)  
Reference: [Workday Connector Reference](https://docs.mulesoft.com/workday-connector/latest/workday-reference)

## [](#17-0-0)17.0.0

**November 6, 2026**

### What’s New

- This connector is now compatible with Java 17 only.
- The connector now uses Workday API v47.0 instead of v46.0. Workday removes three operation choices from the **Financial Management** and **Compensation** services. Service-specific connector operations remain available. Review the required migrations in [Removed Workday Operations](https://docs.mulesoft.com/workday-connector/latest/workday-connector-upgrade-migrate#removed-workday-operations). Workday-deprecated operation choices remain available. See [Workday-Deprecated Operations](https://docs.mulesoft.com/workday-connector/latest/workday-connector-upgrade-migrate#deprecated-workday-operations) when planning replacements. For more information, see [**Financial Management**](https://docs.mulesoft.com/workday-connector/latest/workday-reference#financialManagement) and [**Compensation**](https://docs.mulesoft.com/workday-connector/latest/workday-reference#compensation).
- Workday API v47.0 adds 51 operation choices across 15 existing service components. Select the service component and choose the API operation in its **Operation** field. These choices aren’t new dedicated connector components. See [Added Workday Operations](https://docs.mulesoft.com/workday-connector/latest/workday-connector-upgrade-migrate#added-workday-operations) for the complete list and links to the service reference sections.
- The SOAP engine is upgraded to version 3.0.3. Test SOAP requests, response mappings, and authentication before deploying to production.
- Timeout unit XML attributes are renamed: `responseTimeoutUnit` is now `responseTimeoutTimeUnit`, `connectionTimeoutUnit` is now `connectionTimeoutTimeUnit`, and `connectionIdleTimeoutUnit` is now `connectionIdleTimeoutTimeUnit`. The **Response Timeout** default remains 60 seconds, and the **Connection Timeout** and **Connection Idle Timeout** defaults remain 30 seconds. For migration steps, see [Configuration Migration](https://docs.mulesoft.com/workday-connector/latest/workday-connector-upgrade-migrate#configuration-migration). For more information, see [Configuration](https://docs.mulesoft.com/workday-connector/latest/workday-reference#config) and [Workday Basic Authentication Connection Type](https://docs.mulesoft.com/workday-connector/latest/workday-reference#config_basic-authentication-api).
- The **Signature Algorithm** for X.509 authentication now supports only `RSA_SHA256`, which replaces the previous `RSA_SHA1` default. Custom SOAP headers are now sent and included in the signed envelope. The header input must have a `headers` root element. For more information, see [X.509 Authentication Connection Type](https://docs.mulesoft.com/workday-connector/latest/workday-reference#config_x509-authentication).
- The OAuth **State** field is now labeled **OAuth State**. The X.509 **Type**, **Password**, and **Alias** fields are now labeled **Key Store Type**, **Key Store Password**, and **Key Alias**. Their XML attribute names are unchanged. For more information, see [Workday OAuth Code Authentication Connection Type](https://docs.mulesoft.com/workday-connector/latest/workday-reference#Config_WorkdayOauthAuthentication) and [X.509 Authentication Connection Type](https://docs.mulesoft.com/workday-connector/latest/workday-reference#config_x509-authentication).
- **Host name** now accepts only a hostname with an optional port. Values containing a URL scheme, user information, path, query, fragment, or spaces are rejected. Tenant names are URL-encoded in service addresses, and user and tenant values are XML-escaped in SOAP requests. For more information, see [Workday Basic Authentication Connection Type](https://docs.mulesoft.com/workday-connector/latest/workday-reference#config_basic-authentication-api), [Workday OAuth Code Authentication Connection Type](https://docs.mulesoft.com/workday-connector/latest/workday-reference#Config_WorkdayOauthAuthentication), and [X.509 Authentication Connection Type](https://docs.mulesoft.com/workday-connector/latest/workday-reference#config_x509-authentication).
- **Content** and **Headers** for SOAP operations now use the Any type, instead of Binary. Operations also expose **Encoding** to override the configuration encoding and **Error Mappings** to map connector errors. For more information, see the [Workday Connector Reference](https://docs.mulesoft.com/workday-connector/latest/workday-reference) and [Error Mapping](https://docs.mulesoft.com/workday-connector/latest/workday-reference#ErrorMapping).
- Authentication faults on Basic and X.509 connections now raise `WORKDAY:UNAUTHORIZED`. Authorization and invalid-ID validation faults can raise `WORKDAY:INSUFFICIENT_PRIVILEGES` and `WORKDAY:NOT_FOUND`. Transport failures raise `WORKDAY:CONNECTIVITY`, and request timeouts raise `WORKDAY:TIMEOUT`. Review error handlers and reconnection behavior in [Understand Commonly Thrown Exceptions](https://docs.mulesoft.com/workday-connector/latest/workday-connector-troubleshoot#understand-commonly-thrown-exceptions).
- The new `WORKDAY:SERVICE_UNAVAILABLE` error is a child of `WORKDAY:CONNECTIVITY`. HTTP 429 and 503 responses map to this error internally and can surface as `WORKDAY:CONNECTIVITY` after runtime retries. For more information, see [Understand Commonly Thrown Exceptions](https://docs.mulesoft.com/workday-connector/latest/workday-connector-troubleshoot#understand-commonly-thrown-exceptions).
- **Object Type** on the **On Modified Objects** source is now an enumeration instead of a string. The supported object types are unchanged. For more information, see [**On Modified Objects**](https://docs.mulesoft.com/workday-connector/latest/workday-reference#modified-objects-listener).
- **Watermark Enabled** on the **On Modified Objects** source now defaults to `true`. After a restart, a stored watermark takes precedence over **Updated From**. Watermarks now represent the end of the polling window instead of the time a record was emitted. For more information, see [**On Modified Objects**](https://docs.mulesoft.com/workday-connector/latest/workday-reference#modified-objects-listener).
- The **On Modified Objects** source now uses the same time bounds for every page in a poll. With watermarks enabled, a window limited by `maxItemsPerPoll` is fetched again on subsequent polls so Mule can filter previously emitted records. Invalid **Updated From** or **Time Zone** values now fail at source startup with `WORKDAY:VALIDATION_ERROR`. Review replay and restart considerations in [Polling Migration](https://docs.mulesoft.com/workday-connector/latest/workday-connector-upgrade-migrate#polling-migration). For more information, see [**On Modified Objects**](https://docs.mulesoft.com/workday-connector/latest/workday-reference#modified-objects-listener).
- The `SoapAttributes` class moves from `com.mulesoft.connector.workday.extension.api` to `com.mulesoft.connector.workday.extension.api.attributes`. The class is now immutable and adds **Status Code** and **Reason Phrase**. Algorithm and keystore parameter classes move to `com.mulesoft.connector.workday.extension.api.parameter`. Update custom Java imports and DataWeave references. For more information, see [SOAP Attributes](https://docs.mulesoft.com/workday-connector/latest/workday-reference#SoapAttributes).
- **Transport Headers** in SOAP response attributes now preserve case-insensitive header lookup. For more information, see [SOAP Attributes](https://docs.mulesoft.com/workday-connector/latest/workday-reference#SoapAttributes).
- SOAP debug logging now redacts password, binary security token, and signature values. Other payload data and custom headers can still contain sensitive information. Enable debug logging only when necessary and restrict access to the logs.
- The connector no longer depends on the REST SDK commons library.

For more information about how to upgrade, see [Upgrading and Migrating Workday Connector to 17.x](https://docs.mulesoft.com/workday-connector/latest/workday-connector-upgrade-migrate).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v47.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
</tbody>
</table>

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are updated:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries now use version 3.2.4 and the <code>tools.jackson.core</code> group. The <code>jackson-annotations</code> dependency remains on the 2.x line.</p>
</li>
<li>
<p>The <code>asm</code> library is upgraded to version 9.11.1.</p>
</li>
<li>
<p>The <code>commons-collections4</code> library is upgraded to version 4.6.0.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.8.0-jre.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.21.0.</p>
</li>
<li>
<p>The connector now uses the <code>commons-text</code> library version 1.15.0.</p>
</li>
<li>
<p>The <code>mule-wsdl-parser</code> library is upgraded to version 1.4.14.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24542043, W-24340634, W-24118105, W-3300013, W-22964142</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#16-7-1)16.7.1

**August 3, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v46.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>jackson</code> library is upgraded to version 2.22.1 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23623414</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#16-7-0)16.7.0

**April 23, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v46.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The connector now provides improved X.509 certificate authentication reliability in environments with restricted security providers.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21346211</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#16-6-0)16.6.0

**April 3, 2026**

### What’s New

- Workday Connector now supports Workday API v46.0.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v46.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#16-5-0)16.5.0

**March 12, 2026**

### What’s New

- In the **x.509 Authentication** connection type, the **Key store path** field now includes `BCFKS`.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This release includes general security fixes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21346211</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#16-4-2)16.4.2

**March 8, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>soap.engine.version</code> library is upgraded to version 1.10.2.</p>
</li>
<li>
<p>The <code>commons-text</code> library is upgraded to version 1.14.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21134485</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#16-4-1)16.4.1

**August 31, 2025**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Workday Connector with the <strong>x.509 Authentication</strong> connection type now correctly handles relative paths for keystore files and no longer requires an absolute path to the keystore files.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18134597</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#16-4-0)16.4.0

**May 12, 2025**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This release includes general security fixes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18198183</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#16-3-0)16.3.0

**March 12, 2025**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This release includes general security fixes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-17144244</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#16-2-2)16.2.2

**November 7, 2024**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>commons-collections:commons-collections</code> version 3.2.2 library is now excluded to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16863203</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#16-2-1)16.2.1

**October 16, 2024**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>org.mule.connectors:mule-soap-engine</code> library is upgraded to version 1.9.3 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16863721</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#16-2-0)16.2.0

**October 7, 2024**

### What’s New

- The connector now supports the **Workday OAuth Code Authentication Connection** connection type to seamlessly integrate with OAuth2-compliant authorization servers. For more information, refer to [Workday OAuth Code Authentication Connection Type](https://docs.mulesoft.com/workday-connector/latest/workday-reference#Config_WorkdayOauthAuthentication).
- The connector now supports the **Unauthorize** operation. For more information, refer to [Unauthorize](https://docs.mulesoft.com/workday-connector/latest/workday-reference#Unauthorize).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#16-1-1)16.1.1

**June 14, 2024**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DOCTYPE declarations are disabled to address reported XML External Entity Injection security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15200141</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#16-1-0)16.1.0

**April 11, 2024**

### What’s New

- This connector is now FIPS 140-2 compliant.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#16-0-2)16.0.2

**January 23, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#16-0-1)16.0.1

**November 29, 2023**

### What’s New

- The com.google.guava library is upgraded to version 32.0.0-jre.
- The org.jetbrains.kotlin library is upgraded to version 1.7.10.
- The org.apache.santuario:xmlsec library is upgraded to version 2.2.6.
- The org.bouncycastle:bcprov-jdk18on library is now removed.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The following libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The com.google.guava library is upgraded to version 32.0.0-jre.</p>
</li>
<li>
<p>The org.jetbrains.kotlin library is upgraded to version 1.7.10.</p>
</li>
<li>
<p>The org.apache.santuario:xmlsec library is upgraded to version 2.2.6.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14388392</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The org.bouncycastle:bcprov-jdk18on library is now removed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14388392</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#16-0-0)16.0.0

**May 4, 2023**

### What’s New

- The connector is upgraded to Workday API version 40.0.
- The connector now supports the **ACA Partner Integrations** and **Student Transfer Credit** operations.
- The connector now throws the new `WORKDAY:BAD_REQUEST` error.
- The com.fasterxml.jackson.core library is upgraded to version 2.15.0 to address reported security vulnerabilities.
- The mule-soap-engine library is upgraded to version 1.7.2 to address reported security vulnerabilities.
- The org-springframework library is upgraded to version 5.3.27 to address reported security vulnerabilities.

To learn more about the changes in this major release, see [Upgrade Workday Connector](https://docs.mulesoft.com/workday-connector/latest/workday-connector-upgrade-migrate).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

## [](#15-0-14)15.0.14

**July 1, 2024**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The overall stability and performance of the connector are improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15239656</p></td>
</tr>
</tbody>
</table>

## [](#15-0-13)15.0.13

**October 18, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by removing the jsoup <code>org.jsoup:jsoup:1.14.3</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11658649, W-11824232</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading the Jackson Databind dependency from <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.14.0-rc1</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11853426</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading the Apache Commons-Text dependency from <code>org.apache.commons:commons-text:1.6</code> to <code>org.apache.commons:commons-text:1.10.0</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11913986</p></td>
</tr>
</tbody>
</table>

## [](#15-0-12)15.0.12

**July 22, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading the HTTP Client dependency from <code>org.apache.httpcomponents:httpclient:4.5.10</code> to <code>org.apache.httpcomponents:httpclient:4.5.13</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11436460</p></td>
</tr>
</tbody>
</table>

## [](#15-0-11)15.0.11

**June 16, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The connector no longer contains a policy violation in the <code>sizeof-agent</code> transitive dependency.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11074604</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The connector now excludes unnecessary artifacts from a transitive dependency.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11279931</p></td>
</tr>
</tbody>
</table>

## [](#15-0-10)15.0.10

**June 6, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The connection validation now succeeds even if the user does not have access to the <code>Performance_Management</code> service.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11193505</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading the Spring Framework library from <code>org.springframework:spring-context:5.3.18</code> to <code>org.springframework:spring-context:5.3.20</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11195299</p></td>
</tr>
</tbody>
</table>

## [](#15-0-9)15.0.9

**May 12, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading the Spring Framework library from <code>org.springframework:spring-context:5.3.18</code> to <code>org.springframework:spring-context:5.3.19</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11074603</p></td>
</tr>
</tbody>
</table>

## [](#15-0-8)15.0.8

**April 29, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized the connector to improve its overall stability and performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10574582, W-10574581, W-10574580, W-10574462, W-10574440, W-10574444, W-10574439, W-10574489, W-10574413, W-10574467, W-10574483</p></td>
</tr>
</tbody>
</table>

## [](#15-0-7)15.0.7

**April 19, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading the Mule SOAP Engine library from <code>org.mule.connectors:mule-soap-engine:1.6.8</code> to <code>org.mule.connectors:mule-soap-engine:1.6.9</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10933796</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading the Spring Framework library from <code>org.springframework:spring-context:5.1.6.RELEASE</code> to <code>org.springframework:spring-context:5.3.19</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11001897</p></td>
</tr>
</tbody>
</table>

## [](#15-0-6)15.0.6

**April 11, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized the connector to improve its overall stability and performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10663753</p></td>
</tr>
</tbody>
</table>

## [](#15-0-5)15.0.5

**March 31, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Upgraded <code>com.fasterxml.jackson.core:jackson-databind:2.12.6</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.1</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10920503</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Upgraded <code>org.mule.connectors:mule-soap-engine:1.5.0</code> to <code>org.mule.connectors:mule-soap-engine:1.6.8</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10920497</p></td>
</tr>
</tbody>
</table>

## [](#15-0-4)15.0.4

**January 27, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Upgraded library dependencies.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-24297</p></td>
</tr>
</tbody>
</table>

## [](#15-0-3)15.0.3

**January 7, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading the XMLSec library from <code>com.fasterxml.jackson.core:jackson-databind:2.11.2</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.12.6</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-9842</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Upgraded library dependencies.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-9855</p></td>
</tr>
</tbody>
</table>

## [](#15-0-2)15.0.2

**December 20, 2021**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Upgraded library dependencies.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-9685</p></td>
</tr>
</tbody>
</table>

## [](#15-0-1)15.0.1

**December 15, 2021**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Upgraded library dependencies.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-9569</p></td>
</tr>
</tbody>
</table>

## [](#15-0-0)15.0.0

**November 18, 2021**

### What’s New

- Upgraded the Workday API to 37.0.
- Added the **Drive**, **Metadata Translations**, and **Org Studio** operations.

To learn more about the changes in this major release, refer to [Upgrade Workday Connector](https://docs.mulesoft.com/workday-connector/latest/workday-connector-upgrade-migrate).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

## [](#14-1-1)14.1.1

**January 13, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v36.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Upgraded library dependencies.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-9974</p></td>
</tr>
</tbody>
</table>

## [](#14-1-0)14.1.0

**October 6, 2021**

### What’s New

- Added the ability to include headers in requests.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v36.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Removed the vulnerabilities caused by the XMLSec library.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-8981</p></td>
</tr>
</tbody>
</table>

## [](#14-0-1)14.0.1

**September 8, 2021**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v36.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized the connector to improve its overall stability and performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-443</p></td>
</tr>
</tbody>
</table>

## [](#14-0-0)14.0.0

**March 15, 2021**

### [](#compatibility-36)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v36.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### [](#features)Features

- Upgraded the Workday API to 36.0. (CONN-7708)
- Added the **Scheduling** operation, which enables you to invoke the Workday Scheduling web service.

To learn more about the changes in this major release, see [Upgrade Workday Connector](https://docs.mulesoft.com/workday-connector/latest/workday-connector-upgrade-migrate).

### [](#fixed-issues-30)Fixed Issues

- None.

## [](#13-0-1)13.0.1

**November 24, 2020**

### [](#compatibility-37)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v35.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### [](#features-2)Features

- None.

### [](#fixed-issues-31)Fixed Issues

- The **Encoding** field was missing from the **Advanced** tab for the **On Modified Objects** source. (CONN-7215)
- The connector logged a warning message for every HTTP call. (CONN-7216)
- The **On Modified Objects** source exposed incorrect output metadata for the Worker\_Descriptor field. (CONN-7217)

## [](#13-0-0)13.0.0

**October 15, 2020**

### [](#compatibility-38)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v35.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### [](#features-3)Features

- Upgraded the Workday API to 35.0. (CONN-6946)
- Added the **Moments** operation, which enables you to invoke the Workday Moments Web Service.

To learn more about the changes in this major release, see [Upgrade Workday Connector](https://docs.mulesoft.com/workday-connector/latest/workday-connector-upgrade-migrate).

### [](#fixed-issues-32)Fixed Issues

None

## [](#12-1-0)12.1.0

**August 28, 2020**

### [](#compatibility-39)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v34.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### [](#features-4)Features

Added support for client certificate (x.509) authentication.

### [](#fixed-issues-33)Fixed Issues

None

## [](#12-0-2)12.0.2

**June 23, 2020**

### [](#compatibility-40)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v34.0</p></td>
</tr>
</tbody>
</table>

### [](#features-5)Features

None

### [](#fixed-issues-34)Fixed Issues

Fixing issues related to reading the time zone from the configuration of connector source operations.

## [](#12-0-1)12.0.1

**May 15, 2020**

### [](#compatibility-41)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v34.0</p></td>
</tr>
</tbody>
</table>

### [](#features-6)Features

Updated multiple libraries to the latest version.

### [](#fixed-issues-35)Fixed Issues

None

## [](#12-0-0)12.0.0

**April 24, 2020**

### [](#compatibility-42)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v34.0</p></td>
</tr>
</tbody>
</table>

### [](#features-7)Features

- Upgraded the Workday API to 34.0. (CONN-5640)
- Added the `Student Core` operation, which enables you to invoke the Workday Student Core Web Service
- Replaced the `On New Objects` input source with the `On Modified Objects` input source, which polls data more efficiently
- Changed all operations so that they return headers as attributes
- Added the ability to create response timeouts for the input source (`On Modified Objects`) and all connector operations by using the new `Response Timeout` and `Response Timeout Unit` fields
- Split the connection timeout fields into value and time unit fields

For more information, see [Upgrade the Connector to Version 12.0](https://docs.mulesoft.com/workday-connector/latest/workday-connector-upgrade-migrate).

### [](#fixed-issues-36)Fixed Issues

- Unexpected error while consuming a web service operation. (SE-15544)
- Metadata propagation error. (CONN-2127)
- Workday trigger not working. (CONN-3822)

## [](#11-1-3)11.1.3

**April 28, 2020**

### [](#compatibility-43)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v32.1</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-37)Fixed Issues

Fixed the error caused when an empty response was returned from the Workday API. (SE-15544)

## [](#11-1-2)11.1.2

**February 5, 2020**

### [](#compatibility-44)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v32.1</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-38)Fixed Issues

Improved the tooltip for the Tenant Name parameter. (CONN-4741)

## [](#11-1-1)11.1.1

**October 24, 2019**

### [](#compatibility-45)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v32.1</p></td>
</tr>
</tbody>
</table>

### [](#features-8)Features

Memory management improvements

### [](#fixed-issues-39)Fixed Issues

None

### [](#known-issues)Known Issues

- When using Workday Connector in Anypoint Studio, depending on connectivity conditions, a timeout can occur while obtaining Workday metadata. See [Increase Timeout in Studio](https://docs.mulesoft.com/workday-connector/latest/workday-connector-studio#increase-timeout-in-studio) in the Workday Connector documentation.
- The only way to test connections between a Mule app and Workday is to have permissions for the **Get\_Degrees** operation in the Performance\_Management web service.

## [](#11-1-0)11.1.0

**September 27, 2019**

### [](#compatibility-46)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v32.1</p></td>
</tr>
</tbody>
</table>

### [](#features-9)Features

- Improved error handling. The validation `WORKDAY:VALIDATION_ERROR` and the processing `WORKDAY:PROCESSING_ERROR` error types were added.
- The Workday 11.0.0 **Max In Memory Size** field name was changed in Workday 11.1.0 to **In Memory Size**. The type and description for this field stays the same.

See [Workday Connector Reference](https://docs.mulesoft.com/workday-connector/latest/workday-reference).

### [](#fixed-issues-40)Fixed Issues

None

## [](#11-0-0)11.0.0

**July 16, 2019**

### [](#compatibility-47)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v32.1</p></td>
</tr>
</tbody>
</table>

### [](#features-10)Features

- Added support for Workday API version 32.1.
- Added support for TLS.
- Improved error descriptions.

### [](#fixed-issues-41)Fixed Issues

None

## [](#10-0-1)10.0.1

**June 21, 2019**

### [](#compatibility-48)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v28.0, v29.0, v30.0</p></td>
</tr>
</tbody>
</table>

### [](#features-11)Features

None

### [](#fixed-issues-42)Fixed Issues

Workday passwords that contained special characters (such as `< > & "`) caused connectivity issues. \[SE-12090\]

## [](#10-0-0)10.0.0

**November 9, 2018**

### [](#compatibility-49)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v28.0, v29.0, v30.0</p></td>
</tr>
</tbody>
</table>

### [](#features-12)Features

- This connector now supports multiple versions of the Workday API.
- New Object Trigger - You can now start a flow with the connector every time an object of a specific type is created.

### [](#fixed-issues-43)Fixed Issues

None

## [](#9-2-0)9.2.0

**March 15, 2018**

### [](#compatibility-50)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v29.1</p></td>
</tr>
</tbody>
</table>

### [](#features-13)Features

None

### [](#fixed-issues-44)Fixed Issues

Fixed test connectivity

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)