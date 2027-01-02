---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c6f500f1b3fe73f07b51ef89c36cf0308154b5a9dc6a857cfde33e07031f1d42
title: Informatica Business 360 Connector 1.0 Examples
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/informatica-b360-connector/latest/informatica-b360-connector-examples.md
canonical_url: https://docs.mulesoft.com/informatica-b360-connector/latest/informatica-b360-connector-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8fe4bbefb7f82a3a1cfe8ef29ed4ef8cc1deb535d43dbba2a00cbfd6017248fc
description: MuleSoft Documentation Site
products:
  - Informatica Business 360 Connector
release: "1.0"
latest: true
---
---
product: Informatica Business 360 Connector
version: 1.0
is-latest-version: true
---

# Informatica Business 360 Connector 1.0 Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This page provides examples for Informatica Business 360 Connector operations. Each example shows
the XML configuration you can use in Anypoint Studio or a text editor.

## Before You Begin

- Access to an Informatica Business 360 (MDM) environment with valid credentials

- A Mule project with Informatica Business 360 Connector added as a dependency

- A configured global element for the connector (see
  [Using Anypoint Studio to Configure Informatica Business 360 Connector 1.0](https://docs.mulesoft.com/informatica-b360-connector/latest/informatica-b360-connector-studio))

## Create and Read a Business Entity

This example creates a new person record and then reads it back using the returned business ID.

### XML Configuration

```xml
<flow name="create-and-read-entity-flow">
    <scheduler>
        <scheduling-strategy>
            <fixed-frequency frequency="60" timeUnit="SECONDS" />
        </scheduling-strategy>
    </scheduler>

    <!-- Create a new person record -->
    <informatica-b360:create-entity
        config-ref="InfaB360_Config"
        objectType="c360.person"
        sourceSystem="b360.default.system">
        <informatica-b360:payload><![CDATA[#[output application/json ---
        {
            firstName: "Jane",
            lastName: "Smith"
        }]]]></informatica-b360:payload>
    </informatica-b360:create-entity>

    <set-variable variableName="businessId" value="#[payload.businessId]" />
    <logger level="INFO" message="Created entity with businessId: #[vars.businessId]" />

    <!-- Read the created record -->
    <informatica-b360:read-entity
        config-ref="InfaB360_Config"
        objectType="c360.person"
        businessId="#[vars.businessId]" />

    <logger level="INFO" message="Read entity: #[payload]" />
</flow>
```

## Update and Partial Update a Record

This example shows both a full update (PUT) and a field-level partial update (PATCH) using JSON
Patch format.

### XML Configuration

```xml
<flow name="update-entity-flow">
    <http:listener config-ref="HTTP_Listener_Config" path="/update" />

    <!-- Full update: all mandatory fields must be included -->
    <informatica-b360:update-entity
        config-ref="InfaB360_Config"
        objectType="c360.person"
        businessId="#[attributes.queryParams.businessId]"
        sourceSystem="b360.default.system">
        <informatica-b360:payload><![CDATA[#[output application/json ---
        {
            firstName: "Jane",
            lastName: "Doe"
        }]]]></informatica-b360:payload>
    </informatica-b360:update-entity>

    <logger level="INFO" message="Full update result: #[payload]" />

    <!-- Partial update: only change the lastName field -->
    <informatica-b360:partial-update-entity
        config-ref="InfaB360_Config"
        objectType="c360.person"
        businessId="#[attributes.queryParams.businessId]"
        sourceSystem="b360.default.system">
        <informatica-b360:update-operations><![CDATA[#[output application/json ---
        [
            {
                op: "replace",
                path: "lastName",
                value: "UpdatedName"
            }
        ]]]]></informatica-b360:update-operations>
    </informatica-b360:partial-update-entity>

    <logger level="INFO" message="Partial update result: #[payload]" />
</flow>
```

## Delete and Restore a Record

This example soft-deletes a record and then restores it.

### XML Configuration

```xml
<flow name="delete-and-restore-flow">
    <http:listener config-ref="HTTP_Listener_Config" path="/delete-restore" />

    <!-- Soft-delete the record -->
    <informatica-b360:delete-entity
        config-ref="InfaB360_Config"
        objectType="c360.person"
        businessId="#[attributes.queryParams.businessId]"
        sourceSystem="b360.default.system" />

    <logger level="INFO" message="Delete result: #[payload]" />

    <!-- Restore the soft-deleted record -->
    <informatica-b360:restore-entity
        config-ref="InfaB360_Config"
        objectType="c360.person"
        businessId="#[attributes.queryParams.businessId]"
        sourceSystem="b360.default.system" />

    <logger level="INFO" message="Restore result: #[payload]" />
</flow>
```

## Search with Pagination

This example performs a full-text search and iterates over paginated results.

### XML Configuration

```xml
<flow name="search-flow">
    <http:listener config-ref="HTTP_Listener_Config" path="/search" />

    <informatica-b360:search
        config-ref="InfaB360_Config"
        objectType="c360.person"
        pageSize="50"
        recordOffset="0"
        recordsToReturn="100">
        <informatica-b360:query><![CDATA[#[output application/json ---
        {
            search: "*",
            sort: [
                { fieldName: "lastName", order: "ASCENDING" }
            ]
        }]]]></informatica-b360:query>
    </informatica-b360:search>

    <!-- Results are automatically paginated — iterate over them -->
    <foreach>
        <logger level="INFO" message="Search result: #[payload]" />
    </foreach>
</flow>
```

## Fuzzy Matching with Search Match V1

This example performs ML-based fuzzy matching against source records to find similar person records.

### XML Configuration

```xml
<flow name="search-match-v1-flow">
    <http:listener config-ref="HTTP_Listener_Config" path="/match-v1" />

    <informatica-b360:search-match-v1
        config-ref="InfaB360_Config"
        objectType="c360.person">
        <informatica-b360:payload><![CDATA[#[output application/json ---
        {
            searchControls: {
                maxRecordsToReturn: 20,
                searchLevel: "Typical",
                fileRecordLimit: 1000,
                matchPreference: "BEST_SCORE"
            },
            data: {
                searchRecord: {
                    fullName: "JANE SMITH"
                }
            }
        }]]]></informatica-b360:payload>
    </informatica-b360:search-match-v1>

    <logger level="INFO" message="Match V1 results: #[payload]" />
</flow>
```

## Error Handling

This example shows how to handle specific connector error types in your flows.

### XML Configuration

```xml
<flow name="error-handling-flow">
    <http:listener config-ref="HTTP_Listener_Config" path="/read" />

    <try>
        <informatica-b360:read-entity
            config-ref="InfaB360_Config"
            objectType="c360.person"
            businessId="#[attributes.queryParams.businessId]" />
        <error-handler>
            <on-error-continue type="INFORMATICA-B360:NOT_FOUND">
                <set-payload value='#[output application/json --- { error: "Record not found" }]' />
            </on-error-continue>
            <on-error-continue type="INFORMATICA-B360:RATE_LIMITED">
                <logger level="WARN" message="Rate limited. Consider adding retry logic" />
                <set-payload value='#[output application/json --- { error: "Rate limited, try again later" }]' />
            </on-error-continue>
            <on-error-propagate type="INFORMATICA-B360:SERVER_ERROR">
                <logger level="ERROR" message="Server error: #[error.description]" />
            </on-error-propagate>
        </error-handler>
    </try>
</flow>
```

## Retry with Until Successful

This example wraps a connector operation with `until-successful` for automatic retry on transient
failures.

### XML Configuration

```xml
<flow name="retry-flow">
    <http:listener config-ref="HTTP_Listener_Config" path="/read-with-retry" />

    <until-successful maxRetries="3" millisBetweenRetries="2000">
        <informatica-b360:read-entity
            config-ref="InfaB360_Config"
            objectType="c360.person"
            businessId="#[attributes.queryParams.businessId]" />
    </until-successful>

    <logger level="INFO" message="Entity: #[payload]" />
</flow>
```

## See Also

- [Informatica Business 360 Connector Reference](https://docs.mulesoft.com/informatica-b360-connector/latest/informatica-b360-connector-reference)

- [Using Anypoint Studio to Configure Informatica Business 360 Connector](https://docs.mulesoft.com/informatica-b360-connector/latest/informatica-b360-connector-studio)

- [Salesforce Help](https://help.salesforce.com/s/)
