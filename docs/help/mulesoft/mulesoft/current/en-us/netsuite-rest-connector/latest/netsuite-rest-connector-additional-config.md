---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6ce5d6b0aae18c61fc38c22a28954dabba0b01ab648944067642db030979ef9c
title: NetSuite REST Connector 1.1 - Additional Configuration Information
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/netsuite-rest-connector/latest/netsuite-rest-connector-additional-config.md
canonical_url: https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-additional-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 10b9bf26d098234f11f1a50862d17d87256c5acaea8386159b5ce80ddef81729
description: MuleSoft Documentation Site
products:
  - NetSuite REST Connector
release: "1.1"
latest: true
---
---
product: NetSuite REST Connector
version: 1.1
is-latest-version: true
---

# NetSuite REST Connector 1.1 - Additional Configuration Information

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

NetSuite REST Connector provides detailed configuration information for each operation and source
type. Select the category you want to configure.

## Request Headers, Query Parameters, and Proxy

Connection **Default Headers** and **Query Parameters** are added to every NetSuite REST request,
including polling-source requests. Operation-level **Custom Headers** and **Custom Query
Parameters** override connection defaults with the same name. Polling sources don’t have these
operation fields.

The connector always sends `Authorization`. It sends `Content-Type` when the operation includes a
body. It sends `Prefer: respond-async` on batch operations and `Prefer: transient` on SuiteQL and
change-tracking requests. When an operation sets `Accept`, including **Initialize Record
(Transform)**, **Transform Record**, **Create Form**, **Edit Form**, **Get Select Value**, and the
metadata catalog operations, that value is used. These connector-set headers replace a custom or
default header with the same name.

Set the HTTP proxy on the connection **Proxy** tab. **Host** and **Port** must both be set, or both
left empty. If only one is set, the connector fails with
`Proxy Host and Port must both be set, or both left empty`. **Port** must be between 1 and 65535.
The proxy is used for NetSuite REST calls and for the OAuth token request. For the field
descriptions, see
[OAuth 2.0 Client Credentials (JWT Bearer)](https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-reference#Config_Connection).

```xml
<ms-netsuite-rest:config name="Config">
    <ms-netsuite-rest:connection
        accountId="${netsuite.accountId}"
        clientId="${netsuite.clientId}"
        certificateId="${netsuite.certificateId}"
        privateKey="${secure::netsuite.privateKey}"
        signatureAlgorithm="ES512"
        host="${netsuite.proxy.host}"
        port="${netsuite.proxy.port}"
        username="${netsuite.proxy.username}"
        password="${secure::netsuite.proxy.password}"
        nonProxyHosts="localhost,127.0.0.1">
        <ms-netsuite-rest:default-headers>
            <ms-netsuite-rest:default-header key="X-Example-Header" value="from-connection"/>
        </ms-netsuite-rest:default-headers>
        <ms-netsuite-rest:default-query-params>
            <ms-netsuite-rest:default-query-param key="exampleParam" value="from-connection"/>
        </ms-netsuite-rest:default-query-params>
    </ms-netsuite-rest:connection>
</ms-netsuite-rest:config>

<ms-netsuite-rest:get-server-time
    config-ref="Config"
    doc:name="Get Server Time"
    customHeaders='#[{"X-Example-Header": "from-operation"}]'
    customQueryParams='#[{"exampleParam": "from-operation"}]'/>
```

- [Configure Record Operations](https://docs.mulesoft.com/netsuite-rest-connector/latest/configuring-record-operations)

- [Configure Batch and Asynchronous Operations](https://docs.mulesoft.com/netsuite-rest-connector/latest/configuring-batch-operations)

- [Configure Query Operations](https://docs.mulesoft.com/netsuite-rest-connector/latest/configuring-query-operations)

- [Configure Metadata Operations](https://docs.mulesoft.com/netsuite-rest-connector/latest/configuring-metadata-operations)

- [Configure Change-Tracking Sources](https://docs.mulesoft.com/netsuite-rest-connector/latest/configuring-change-tracking-sources)
