---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ed6ddd075791e2511b09655225ae2b6fee3661ad62c978e1cdabe9581a66c8e9
title: Microsoft Dynamics 365 for Finance & Operations Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/microsoft-365-ops-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/microsoft-365-ops-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a820bb25b4714dc9c4fb9f27ad028b3c828f3dcf07420111f4e789924882537a
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Microsoft Dynamics 365 for Finance & Operations Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Microsoft Dynamics 365 for Finance & Operations allows you to connect to a
Microsoft Dynamics 365 for Finance & Operations instance.

Guide: [Microsoft 365 Ops Connector User Guide](https://docs.mulesoft.com/microsoft-365-ops-connector/latest/)

## 3.1.13

**May 20, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

## 3.1.12

**December 7, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>Retrieve Multiple</strong> operation now processes custom query parameters correctly.</p></td><td><p>W-14478124</p></td></tr></tbody></table>

## 3.1.11

**October 11, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The OAuth token is now properly refreshed when it expires.</p></td><td><p>W-14225689</p></td></tr></tbody></table>

## 3.1.10

**March 28, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector no longer throws an <code>INVALID_INPUT</code> error when using the DateTimeOffset type.</p></td><td><p>W-12664480</p></td></tr><tr><td><p>The <strong>Retrieve</strong> operation no longer returns only the first 10,000 records since the next page link is not available in the response.</p></td><td><p>W-12547821</p></td></tr></tbody></table>

## 3.1.9

**October 11, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The com.fasterxml.jackson.core library is upgraded to version 2.14.0-rc1 to address reported security vulnerabilities.</p></td><td><p>W-11853431</p></td></tr></tbody></table>

## 3.1.8

**June 29, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The input for <strong>Execute operation</strong> is now sent properly to Microsoft Dynamics.</p></td><td><p>W-11307571</p></td></tr></tbody></table>

## 3.1.7

**May 19, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector now contains custom logic to configure properties of complex types when creating entities. For more information, refer to <a href="https://docs.mulesoft.com/microsoft-365-ops-connector/latest/microsoft-365-finance-operations-connector-config-topics">Additional Configuration Information</a>.</p></td><td><p>W-11112270</p></td></tr></tbody></table>

## 3.1.6

**April 5, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.12.6</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.12.6.1</code>.</p></td><td><p>W-10920488</p></td></tr></tbody></table>

## 3.1.5

**January 4, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded library dependencies.</p></td><td><p>CONN-9828</p></td></tr></tbody></table>

## 3.1.4

**December 17, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded library dependencies.</p></td><td><p>CONN-9545</p></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Known Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>For Mule runtime engine 4.3.0-202104 and later, if the token expires, the <strong>Acknowledge Export From Recurring Job</strong> operation is not retried properly.</p></td><td><p>MULE-19262</p></td></tr></tbody></table>

## 3.1.3

**November 1, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector received a <code>401</code> error code when a subsequent request used the same token.</p></td><td><p>SE-23238</p></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Known Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>For Mule runtime engine 4.3.0-202104 and later, if the token expires, the <strong>Acknowledge Export From Recurring Job</strong> operation is not retried properly.</p></td><td><p>MULE-19262</p></td></tr></tbody></table>

## 3.1.2

**October 26, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The response payload was not accessible when the connector received a <code>500</code> response code.</p></td><td><p>SE-22453</p></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Known Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>For Mule runtime engine 4.3.0-202104 and later, if the token expires, the <strong>Acknowledge Export From Recurring Job</strong> operation is not retried properly.</p></td><td><p>MULE-19262</p></td></tr></tbody></table>

## 3.1.1

**August 26, 2021**

### Compatibility

Microsoft Dynamics 365 for Finance & Operations Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Optimized the connector to improve its overall stability and performance.</p></td><td><p>N/A</p></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Known Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>For Mule runtime engine 4.3.0-202104 and later, if the token expires, the <strong>Acknowledge Export From Recurring Job</strong> operation is not retried properly.</p></td><td><p>MULE-19262</p></td></tr></tbody></table>

## 3.1.0

**August 23, 2021**

### What’s New

- Added four new operations:

  - **Acknowledge Export From Recurring Job**

  - **Create**

  - **Dequeue Recurring Job**

  - **Export Data From Recurring Job**

- Added the **Expand** parameter, which offers filtering for the **Retrieve Multiple By Query**
  operation.

### Compatibility

Microsoft Dynamics 365 for Finance & Operations Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Known Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>For Mule runtime engine 4.3.0-202104 and later, if the token expires, the <strong>Acknowledge Export From Recurring Job</strong> operation is not retried properly.</p></td><td><p>MULE-19262</p></td></tr></tbody></table>

## 3.0.3

**June 15, 2021**

### Compatibility

Microsoft Dynamics 365 for Finance & Operations Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Known Issues

- For Mule 4.2.1 and 4.2.2, when using the OAuth 2.0 client credentials, you must install the Mule
  runtime engine patch from Microsoft Dynamics 365 for Finance & Operations Connector 3.0 so that
  the connector automatically reconnects for paged operations. (SE-20870)

### Fixed Issues

- There was an error when calling an existing custom service with parameters that were not primitive
  types. (SE-21231)

## 3.0.2

**May 18, 2021**

### Compatibility

Microsoft Dynamics 365 for Finance & Operations Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Known Issues

The Mule runtime engine patch from version 3.0.0 is required for Mule 4.2.1 and 4.2.2 so that the
connector automatically reconnects for paged operations when using OAuth 2.0 client credentials.
(SE-20870)

### Fixed Issues

Added four missing comparison operators (`gt`, `lt`, `ge`, `le`) to use in query operations.

## 3.0.1

**November 18, 2020**

### Compatibility

Microsoft Dynamics 365 for Finance & Operations Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Known Issues

The Mule runtime engine patch from version 3.0.0 is required for Mule 4.2.1 and 4.2.2 so that the
connector automatically reconnects for paged operations when using OAuth 2.0 Client Credentials.

### Fixed Issues

Fixed the reported vulnerabilities for the connector.

## 3.0.0

**October 30, 2020**

### Compatibility

Microsoft Dynamics 365 for Finance & Operations Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

### Features

- Added the OAuth 2.0 Client Credentials Grant authentication method.

- The Connection Timeout and Read Timeout parameters can now have different Time Units.

### Known Issues

- A patch is required for Mule runtime engine 4.2.1 and 4.2.2 so that the connector will
  automatically reconnect for paged operations when using OAuth 2.0 Client Credentials.

### Other

- Removed DYNAMICS365FOROPERATIONS:UNKNOWN Error type

- Connection Timeout is now available only for OAuth Username Password connection type.

## 2.3.0

**September 24, 2020**

### Compatibility

Microsoft Dynamics 365 for Finance & Operations Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 Update 30 (November 2019)</p></td></tr></tbody></table>

The full list of the available Microsoft Dynamics 365 for Finance & Operations versions is available
here:
[https://learn.microsoft.com/en-us/dynamics365/finance/get-started/whats-new-home-page](https://learn.microsoft.com/en-us/dynamics365/finance/get-started/whats-new-home-page)

### Features

Support for Microsoft Dynamics 365 for Finance & Operations version 10.0.6 Update 30

## 2.2.0

**September 16, 2020**

### Compatibility

Microsoft Dynamics 365 for Finance & Operations Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 (November 2019)</p></td></tr></tbody></table>

The full list of the available Dynamics 365 for Finance & Operations versions is available here:
[https://learn.microsoft.com/en-us/dynamics365/finance/get-started/whats-new-home-page](https://learn.microsoft.com/en-us/dynamics365/finance/get-started/whats-new-home-page)

### Features

- TLS support was added for all the connection providers.

## 2.1.2

**July 13, 2020**

### Compatibility

The Microsoft Dynamics 365 for Finance & Operations Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 (November 2019)</p></td></tr></tbody></table>

The full list of the available Dynamics 365 for Finance & Operations versions is available here:
[https://learn.microsoft.com/en-us/dynamics365/finance/get-started/whats-new-home-page](https://learn.microsoft.com/en-us/dynamics365/finance/get-started/whats-new-home-page)

### Fixed Issues

Fixed reported vulnerabilities for the connector.

## 2.1.1

**May 4, 2020**

### Compatibility

Microsoft Dynamics 365 for Finance & Operations Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 (November 2019)</p></td></tr></tbody></table>

The full list of the available Dynamics 365 for Finance & Operations versions is available here:
[https://learn.microsoft.com/en-us/dynamics365/finance/get-started/whats-new-home-page](https://learn.microsoft.com/en-us/dynamics365/finance/get-started/whats-new-home-page)

### Fixed Issues

Upgraded commons-codec:commons-codec:1.10 to commons-codec:commons-codec:1.13 in order to fix
vulnerability issues.

## 2.1.0

**March 20, 2020**

### Compatibility

Microsoft Dynamics 365 for Finance & Operations Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 (November 2019)</p></td></tr></tbody></table>

The full list of the available Dynamics 365 for Finance & Operations versions is available here:
[https://learn.microsoft.com/en-us/dynamics365/finance/get-started/whats-new-home-page](https://learn.microsoft.com/en-us/dynamics365/finance/get-started/whats-new-home-page)

### Features

- Added the new error types TIMEOUT, INVALID\_INPUT, and NOT\_FOUND to enable a more granular
  exception handling.

- When the OAuth2 token expires, the connector now automatically refreshes the token and retries the
  operation, whether or not there is a configured reconnection strategy.

  However, it is recommended that you configure a reconnection strategy, because Mule uses the
  configured reconnection strategy to handle connection issues, such as a lost internet connection.

### Fixed Issues

- Anypoint Studio displayed only one value in Service group and Service name list for the Execute
  operation.

- The output Data Sense for the Retrieve multiple and Retrieve multiple by Query operations
  displayed all fields for the specified entity. Now, the Data Sense displays only the fields
  mentioned in the SELECT part of the query.

- The Read Timeout property is now set properly on the HTTP client used to make API requests.

- The response for the Execute operation is now parsed correctly by the connector.

- When using the OAuth Authorization Code Connection provider, the proxy parameters are now set
  correctly on the underlying HTTP client.

- The Retrieve Multiple operation did not support the whole URL. Now you can use URLs like this one:
  `https://my-dynamics-instance/data/Customers?\$select=WarehouseId,AddressLatitude`.

### Deprecrated Connection Type

The Oauth Username Password connection type has been deprecated.

## 2.0.1

**October 23, 2019**

### Compatibility

The Microsoft Dynamics 365 for Finance & Operations Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 (November 2019)</p></td></tr></tbody></table>

The full list of the available Dynamics 365 for Finance & Operations versions is available here:
[https://learn.microsoft.com/en-us/dynamics365/finance/get-started/whats-new-home-page](https://learn.microsoft.com/en-us/dynamics365/finance/get-started/whats-new-home-page)

### Features

- None.

### Fixed Issues

- Fixed a bug when a query used the equals comparison. \[SE-10937\]

- Fixed a bug with the metadata in **Retrieve multiple by query** operation. \[SE-10937\]

- Fixed upload file bug on the **Import data recurring job** operation. \[SE-13295\]

## 2.0.0

**January 27, 2018**

### Compatibility

Microsoft Dynamics 365 for Finance & Operations Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr><tr><td><p>Microsoft Dynamics 365 for Finance &amp; Operations</p></td><td><p>1611 (November 2016) up to 10.0.6 (November 2019)</p></td></tr></tbody></table>

The full list of the available Dynamics 365 for Finance & Operations versions is available here:
[https://learn.microsoft.com/en-us/dynamics365/finance/get-started/whats-new-home-page](https://learn.microsoft.com/en-us/dynamics365/finance/get-started/whats-new-home-page)

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
