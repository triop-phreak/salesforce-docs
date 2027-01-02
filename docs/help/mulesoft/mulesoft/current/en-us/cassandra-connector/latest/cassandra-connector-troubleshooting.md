---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d32040f718bd2bac5f36dece1ff0466a73e8d9b3e5d3fc440822cc7f06d52ba7
title: Troubleshooting Cassandra Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cassandra-connector/latest/cassandra-connector-troubleshooting.md
canonical_url: https://docs.mulesoft.com/cassandra-connector/latest/cassandra-connector-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 84bb0f1b103a84536f921251eb62d86f1d137022391102469d7caca21ee9712b
description: MuleSoft Documentation Site
products:
  - Apache Cassandra Connector
release: "5.0"
latest: true
---
---
product: Apache Cassandra Connector
version: 5.0
is-latest-version: true
---

# Troubleshooting Cassandra Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To troubleshoot Apache Cassandra (Apache Cassandra Connector), become familiar with the information
about enabling verbose logging and interpreting commonly thrown messages.

## Enable Verbose Logging

To get a better understanding of why an application’s interaction with Cassandra Connector is
failing, temporarily enable verbose logging for the module.

Remember to always disable the enhanced verbosity after troubleshooting, because it affects your
Mule application performance.

To enable verbose logging in the configuration file:

1.  Access Anypoint Studio and navigate to the **Package Explorer** view.

2.  Open your application’s project name.

3.  Open the `src/main/resources` path folder.

4.  Open the `log4j2.xml` file inside the folder.

5.  Add an `<AsyncLogger>` tag inside the `<Loggers>` tag:

    ```xml
    			<Loggers>
    				...
    				<AsyncLogger name="com.mulesoft.connector.cassandradb" level="DEBUG"/>
    				<AsyncLogger name="com.datastax.oss.driver" level="DEBUG"/>
    				...
    			</Loggers>
    ```

6.  Save your application changes.

7.  Click the project name in **Package Explorer** and then click **Run** > **Run As** > **Mule
    Application**.

## Troubleshoot Prepared Statements Cache Size

If you receive the following warning message when running your Mule application:

---

WARN com.datastax.oss.driver Re-preparing already prepared query is generally an anti-pattern and
will likely affect performance. Consider preparing the statement only once. ---

To avoid the previous message, increase the value of the
[**Prepared Statements Cache Size**](https://docs.mulesoft.com/cassandra-connector/latest/cassandra-connector-reference#config_connection) field. Set a
value with at least the number of different statements that you handle in your Mule application.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [Known Issues](https://help.salesforce.com/s/issues)
