---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a91e108c1504a064750e976145be420ccff007b6d094de1e2c98608de77cd7c2
title: Apache Cassandra Connector 4.1 Additional Configuration Information
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cassandra-connector/4.1/cassandra-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/cassandra-connector/4.1/cassandra-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8df3c04acab08aace3d241fc587866644a8f72745f293f0f925c78635b86cd25
description: MuleSoft Documentation Site
products:
  - Apache Cassandra Connector
release: "4.1"
latest: false
---
---
product: Apache Cassandra Connector
version: 4.1
---

# Apache Cassandra Connector 4.1 Additional Configuration Information

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Configure Anypoint Connector for Apache Cassandra (Apache Cassandra Connector) to work in your
environment with basic authentication and DataSense functionality.

## Enable Apache Cassandra Authentication

By default, accessing the Apache Cassandra database does not require credentials. You need to
configure Apache Cassandra to enable authentication. The Apache Cassandra Connector configuration
must match the Apache Cassandra configuration for basic authentication.

After enabling authentication, run the `cqlsh` command from the Apache Cassandra installation home
directory as shown in this example, which uses default credentials with username `cassandra` and
password `cassandra`:

```text
bin/cqlsh localhost -u cassandra -p cassandra
Connected to Test Cluster at localhost:9042.
[cqlsh 5.0.1 | Cassandra 3.10 | CQL spec 3.4.4 | Native protocol v4]
Use HELP for help.
```

1.  After installing Apache Cassandra, open the `conf\cassandra.yaml` file for editing.

2.  Optionally, change the value of `AllowAllAuthenticator` to `PasswordAuthenticator`.

3.  Restart Apache Cassandra.

4.  In a separate terminal tab, verify that Apache Cassandra is running:

    `bin/nodetool status`

## POJO Configuration

The connector exposes multiple operations in the Apache Cassandra Connector Reference. The following
operations accept some POJOs as input parameters, which are needed for the DataSense functionality:

- `addNewColumn`

- `changeColumnType`

- `createKeyspace`

- `createTable`

- `deleteColumnsValue`

- `deleteRows`

- `dropColumn`

- `dropKeyspace`

- `dropTable`

- `executeCQLQuery`

- `getTableNamesFromKeyspace`

- `renameColumn`

- `select`

- `update`

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
