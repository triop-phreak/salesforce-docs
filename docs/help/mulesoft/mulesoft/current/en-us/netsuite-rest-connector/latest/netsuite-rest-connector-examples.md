---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0fea77f32f3a9240e143199ca648f1efbef6df624cd20d9af02991569aec1475
title: NetSuite REST Connector 1.1 Examples
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/netsuite-rest-connector/latest/netsuite-rest-connector-examples.md
canonical_url: https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 253a3e85ca8499a4f96c4454a9d66a29d6e1f5c134ff6373495a94757ee98a5e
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

# NetSuite REST Connector 1.1 Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These examples are Mule apps that expose NetSuite REST Connector through HTTP endpoints. Use them as
a starting point for your own record flows. The first creates a NetSuite `customer` record and
returns its URL. The second deletes a `customer` record by internal ID. The third creates an invoice
from a sales order.

The examples share the same connector configuration.

## Shared Configuration

The examples use OAuth 2.0 client credentials (JWT bearer) to authenticate with NetSuite. Supply all
credentials through properties, and provide the private key through a secure property so that it is
never committed in plain text.

```xml
<configuration-properties file="mule-app.properties"/>

<http:listener-config name="Listener-config">
    <http:listener-connection host="0.0.0.0" port="8081" protocol="HTTP"/>
</http:listener-config>

<ms-netsuite-rest:config name="Config">
    <ms-netsuite-rest:connection
        accountId="${netsuite.accountId}"
        clientId="${netsuite.clientId}"
        certificateId="${netsuite.certificateId}"
        privateKey="${secure::netsuite.privateKey}"
        signatureAlgorithm="ES512"/>
</ms-netsuite-rest:config>
```

The connection parameters are:

- `accountId`

  The NetSuite account ID (for example, the sandbox account `TSTDRV1234567`).

- `clientId` and `certificateId`

  Values from the NetSuite integration record and the mapped certificate.

- `privateKey`

  The PKCS#8 PEM private key that matches the uploaded certificate. Supply it through a secure
  property, and never commit it.

- `signatureAlgorithm`

  The JWT signing algorithm: `ES512` (default), `ES256`, `ES384`, `PS256`, `PS384`, or `PS512`. It
  must match the certificate’s algorithm.

## Example: Create a Record

This example exposes an HTTP endpoint that creates a NetSuite `customer` record from the JSON
request body. On success, NetSuite returns `204 No Content` with the new record’s URL in the
`Location` response header, and the flow logs the status code and the `Location` value.

This example uses the **Create Record** operation, which sends `POST /record/v1/customer`.

```xml
<flow name="create-record-flow">
    <http:listener config-ref="Listener-config" doc:name="Listener" path="/create"/>
    <ms-netsuite-rest:create-record config-ref="Config" doc:name="Create Record" recordType="customer">
        <ms-netsuite-rest:body>#[payload]</ms-netsuite-rest:body>
    </ms-netsuite-rest:create-record>
    <logger level="INFO" doc:name="Logger"
        message="#['Created customer | statusCode=' ++ (attributes.statusCode as String) ++ ' | Location=' ++ (attributes.headers.Location default 'N/A')]"/>
</flow>
```

To test the flow, send a request to the `/create` endpoint:

```bash
curl -X POST "http://localhost:8081/create" \
  -H "Content-Type: application/json" \
  -d '{ "companyName": "Acme Corp", "email": "billing@acme.example", "subsidiary": { "id": "1" } }'
```

NetSuite returns `204 No Content`, and the new record’s URL is on the `Location` header. The logged
line looks like this:

```text
Created customer | statusCode=204 | Location=https://<account>.suitetalk.api.netsuite.com/services/rest/record/v1/customer/1234
```

## Example: Delete a Record

This example exposes an HTTP endpoint that deletes a NetSuite `customer` record by internal ID,
which is supplied as the `id` query parameter. The flow logs the status code. This example is a
natural follow-on to the create example: use the ID from the create response’s `Location` header.

This example uses the **Delete Record** operation, which sends `DELETE /record/v1/customer/{id}`.

```xml
<flow name="delete-record-flow">
    <http:listener config-ref="Listener-config" doc:name="Listener" path="/delete"/>
    <ms-netsuite-rest:delete-record config-ref="Config" doc:name="Delete Record"
        recordType="customer"
        id="#[attributes.queryParams.id]"/>
    <logger level="INFO" doc:name="Logger"
        message="#['Deleted customer | statusCode=' ++ (attributes.statusCode as String)]"/>
</flow>
```

To test the flow, send a request to the `/delete` endpoint:

```bash
curl -X DELETE "http://localhost:8081/delete?id=1234"
```

NetSuite returns `204 No Content` on success, and the flow logs this line:

```text
Deleted customer | statusCode=204
```

If the record doesn’t exist, the connector raises `MS-NETSUITE-REST:NOT_FOUND`.

## Example: Transform a Record

This example creates an invoice from a sales order. The sales order internal ID is the `id` query
parameter, and the JSON request body supplies optional invoice edits. **Transform Record** sends
`POST /record/v1/salesOrder/{id}/!transform/invoice` with `Accept: application/json`. On success,
NetSuite returns `204 No Content`, and the new record’s URL is on the `Location` header.

To preview the invoice before you create it, call **Initialize Record (Transform)** on the same path
with `Accept: application/vnd.oracle.resource+json; type=create-form`. That call doesn’t save the
record. See
[Configure the Initialize Record (Transform) Operation](https://docs.mulesoft.com/netsuite-rest-connector/latest/configuring-record-operations#initialize-record)
and [Configure the Transform Record Operation](https://docs.mulesoft.com/netsuite-rest-connector/latest/configuring-record-operations#transform-record).

```xml
<flow name="transform-record-flow">
    <http:listener config-ref="Listener-config" doc:name="Listener" path="/transform"/>
    <ms-netsuite-rest:transform-record config-ref="Config" doc:name="Transform Record"
        sourceType="salesOrder"
        sourceId="#[attributes.queryParams.id]"
        targetType="invoice">
        <ms-netsuite-rest:body>#[payload]</ms-netsuite-rest:body>
    </ms-netsuite-rest:transform-record>
    <logger level="INFO" doc:name="Logger"
        message="#['Created invoice | statusCode=' ++ (attributes.statusCode as String) ++ ' | Location=' ++ (attributes.headers.Location default 'N/A')]"/>
</flow>
```

To test the flow, send a request to the `/transform` endpoint:

```bash
curl -X POST "http://localhost:8081/transform?id=1234" \
  -H "Content-Type: application/json" \
  -d '{ "memo": "Created from sales order 1234" }'
```

NetSuite returns `204 No Content`, and the new invoice URL is on the `Location` header. The logged
line looks like this:

```text
Created invoice | statusCode=204 | Location=https://<account>.suitetalk.api.netsuite.com/services/rest/record/v1/invoice/5678
```

## See Also

- [NetSuite REST Connector Overview](https://docs.mulesoft.com/netsuite-rest-connector/latest/)

- [NetSuite REST Connector Reference](https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
