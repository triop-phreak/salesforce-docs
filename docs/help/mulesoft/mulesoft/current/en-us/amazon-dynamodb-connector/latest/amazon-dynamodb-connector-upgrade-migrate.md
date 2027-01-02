---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 41763c1d504b054e3af716241479410041409ab87876b58289ac0fd8f44e53c2
title: Upgrading and Migrating Amazon DynamoDB Connector to 2.x
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-dynamodb-connector/latest/amazon-dynamodb-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/amazon-dynamodb-connector/latest/amazon-dynamodb-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 079ec8c0497d01260677ea563e818e621f6e1cadc009fe6e11bbec33ea0da652
description: MuleSoft Documentation Site
products:
  - Amazon DynamoDB Connector
release: "2.0"
latest: true
---
---
product: Amazon DynamoDB Connector
version: 2.0
is-latest-version: true
---

# Upgrading and Migrating Amazon DynamoDB Connector to 2.x

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade Anypoint Connector for Amazon DynamoDB (Amazon DynamoDB Connector) from version 1.x to
version 2.x.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><div><div><p>1.x</p></div></div></td><td><div><div><p>2.x</p></div></div></td></tr></tbody></table>

## Changes in This Release

### 2.0

- This release includes internal improvements for code quality and performance.

- Amazon DynamoDB Connector 2.0 requires Mule runtime 4.6.0 or later. Applications on earlier Mule
  runtimes must stay on 1.6.x.

- The `DYNAMODB:UNKNOWN` error type is removed. An unhandled service error is
  `DYNAMODB:UNEXPECTED_SERVICE_ERROR`. A mapped service error stays a specific DynamoDB error type,
  such as `DYNAMODB:THROTTLING_EXCEPTION`, `DYNAMODB:RESOURCE_NOT_FOUND_EXCEPTION`, or
  `DYNAMODB:VALIDATION_EXCEPTION`. Update flows that handle `DYNAMODB:UNKNOWN`.

- **Connection Timeout**, **Connection Timeout Unit**, **Socket Timeout**, and **Socket Timeout
  Unit** moved from the connection to the connector configuration. You can override them on an
  operation. In XML, set `connectionTimeout`, `connectionTimeoutTimeUnit`, `socketTimeout`, and
  `socketTimeoutTimeUnit` on `dynamodb:config` or `dynamodb:streams-config`. Version 1.x set
  `connectionTimeoutUnit` and `socketTimeoutUnit` on the connection, and those values were the HTTP
  client connection timeout and socket timeout. In 2.0, **Connection Timeout** is the maximum time
  for one DynamoDB request attempt and doesn’t include retries. **Socket Timeout** is the maximum
  time for the whole call, including retries. Both default to `50` seconds. For more information,
  see [Default Configuration](https://docs.mulesoft.com/amazon-dynamodb-connector/latest/amazon-dynamodb-connector-reference#config) and
  [Streams Configuration](https://docs.mulesoft.com/amazon-dynamodb-connector/latest/amazon-dynamodb-connector-reference#streams-config).

- **Put Item** and **Delete Item** return attributes and item collection metrics as null when those
  values are absent, instead of empty collections. Update flows that expect an empty collection. For
  more information, see [Put Item](https://docs.mulesoft.com/amazon-dynamodb-connector/latest/amazon-dynamodb-connector-reference#putItem),
  [Delete Item](https://docs.mulesoft.com/amazon-dynamodb-connector/latest/amazon-dynamodb-connector-reference#deleteItem),
  [Put Item Result](https://docs.mulesoft.com/amazon-dynamodb-connector/latest/amazon-dynamodb-connector-reference#PutItemResult), and
  [Delete Item Result](https://docs.mulesoft.com/amazon-dynamodb-connector/latest/amazon-dynamodb-connector-reference#DeleteItemResult).

- Role connections work when **Try Default AWSCredentials Provider Chain** is enabled. The connector
  then uses the default AWS credentials provider chain for AWS STS. For more information, see
  [Role](https://docs.mulesoft.com/amazon-dynamodb-connector/latest/amazon-dynamodb-connector-reference#config_role).

- You can log AWS request diagnostics at `DEBUG` level. The log omits payloads, item keys,
  credentials, and exception messages. For more information, see
  [Log DynamoDB Requests](https://docs.mulesoft.com/amazon-dynamodb-connector/latest/amazon-dynamodb-connector-xml-maven#debug-logging).

- An unset attribute `bool` or `nullvalue` stays null. The connector doesn’t send that unset value
  as `false`. An unset string set, number set, binary set, map, or list is null instead of an empty
  collection. For more information, see [Get Item](https://docs.mulesoft.com/amazon-dynamodb-connector/latest/amazon-dynamodb-connector-reference#getItem).

- **Put Item** and **Delete Item** now return `attributes` and `itemCollectionMetrics` as null when
  those values are absent, instead of empty collections.

- These libraries are upgraded:

  - The AWS SDK version is upgraded 2.59.11.

  - The Jackson library is upgraded to version 2.23.0.

  - The Netty library is upgraded to version 4.2.21.Final.

  - The Apache Commons Lang library is upgraded to version 3.22.0.

  - The Apache Commons Codec library is upgraded to version 1.23.0.

  - The Apache Commons IO library is upgraded to version 2.22.0.

  - The ModelMapper library is upgraded to version 3.2.8.

## Requirements

Before you upgrade, ensure that your environment meets these requirements:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.6.0 and later</p></td></tr><tr><td><p>Amazon Java SDK for DynamoDB</p></td><td><p>2.59.11</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## Upgrade Prerequisites

Before you perform the upgrade:

1.  Create a backup of your files, data, and configuration.

2.  Use Mule runtime 4.6.0 or later.

3.  Update flows that handle `DYNAMODB:UNKNOWN` to handle `DYNAMODB:UNEXPECTED_SERVICE_ERROR` or the
    specific DynamoDB error type.

4.  If a flow expects **Put Item** or **Delete Item** to return empty collections for attributes or
    item collection metrics, update it to handle null.

5.  If a flow expects an unset string set, number set, binary set, map, or list on an attribute
    value to be an empty collection, update it to handle null.

6.  If you set connection or socket timeouts on the connection, move them to the connector
    configuration or to the operation. Rename `connectionTimeoutUnit` to `connectionTimeoutTimeUnit`
    and `socketTimeoutUnit` to `socketTimeoutTimeUnit`.

## Upgrade Steps

1.  In Anypoint Studio, open your Mule project.

2.  In the `pom.xml` file, update the `mule-amazon-dynamodb-connector` dependency to version
    `2.0.0`.

3.  Move connection and socket timeout values from the connection to `dynamodb:config` or
    `dynamodb:streams-config`, or onto the operation. Use `connectionTimeoutTimeUnit` and
    `socketTimeoutTimeUnit` for the time units.

4.  Update error handlers that handle `DYNAMODB:UNKNOWN`.

5.  Save the project and test the app.

## Verify the Upgrade

After you upgrade:

1.  In Anypoint Studio, verify that there are no errors in the **Problems** or **Console** views.

2.  Verify that the `mule-amazon-dynamodb-connector` dependency version in the project `pom.xml`
    file is `2.0.0`.

3.  Test the connection and the operations your app uses.

4.  If your app reads attribute values, verify that an unset `bool` or `nullvalue` is null and that
    an unset set, map, or list is null.

5.  If your app reads **Put Item** or **Delete Item** attributes or item collection metrics, verify
    that absent values are null.

## Revert the Upgrade

To revert, change the `mule-amazon-dynamodb-connector` dependency in the project’s `pom.xml` file to
the previous 1.6.x version. Apps that can’t run on Mule runtime 4.6.0 or later must stay on 1.6.x.

## See Also

- [Amazon DynamoDB Connector Reference](https://docs.mulesoft.com/amazon-dynamodb-connector/latest/amazon-dynamodb-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
