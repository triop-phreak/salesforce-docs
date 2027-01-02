---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39c5711e9396eeeb89051f0831ac164370753d821daa8900aa8b1b17fbec6012
title: Considerations When Writing Code Extension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-code-ext/guides/considerations-when-writing-custom-code.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/considerations-when-writing-custom-code.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f84f90e68d340aafa28449941cf4b78377a333654f32c1306065a19e79826567
products:
  - Data 360
---
# Considerations When Writing Code Extension

To write code extension logic in Data 360, follow these best practices, architectural constraints, and Spark API limitations.

| Edition Table                                                                                                                                                                                                 |
| :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Available in: **Developer**, **Enterprise**, **Performance**, and **Unlimited** Editions. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm&type=5). |

**note:** Code extension isn't currently supported in orgs that have Bring Your Own Key (BYOK) enabled.

## Best Practices

## Treat the Client as a Thin Plan Builder

Keep your code extension logic in DataFrame and Dataset operations. When you write code extension logic for batch data transforms, use DataFrame operations (such as `filter()`, `groupBy()`, `agg()`, `join()`, and `withColumn()`) rather than iterating over data row by row. These operations are optimized for server-side execution and provide the best performance in Data 360's execution environment.

## Push Work into Spark-Native Expressions

Prefer supported Spark-native expressions and built-in UDFs (user-defined functions) that run on the server over client-side iteration. Use functions from `pyspark.sql.functions` and other Spark-native APIs in your code extension logic. This approach maximizes performance and ensures compatibility with Data 360's execution model.

## Design for Deterministic, Replayable Computation

Keep your transformations free of side effects. The same execution plan can be analyzed or optimized multiple times. Eliminating side effects ensures your code produces consistent results when run with the same input data.

## Validate Feature Parity for Your Version

Treat code extension like a separate API connection. Not all Spark features are available in code extension. Test your code thoroughly in a sandbox before deploying to production.

## Add Observability on Both Ends

In your code extension logic, log important steps in your transformation logic, handle errors gracefully, and provide meaningful error messages. Review execution logs in the Data 360 UI to troubleshoot issues.

For more information, see [Write and Validate Custom Scripts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/author-custom-script.md).

## Limitations

## Not Supported in Data 360 Execution

These features are not supported in the Data 360 execution environment:

- Custom UDFs
- Spark Listeners
- Spark Extensions
- Full access to configuration options

## Resilient Distributed Datasets (RDDs) Are Not Supported

Code extension is built on DataFrame and Dataset APIs. RDDs are not supported. Use DataFrame operations instead.

## SparkContext-Level Patterns Are Not Supported

Many SparkContext-era patterns, such as custom accumulators, arbitrary driver-side callbacks, and some listeners, don't map cleanly to Data 360's execution model. Use DataFrame and Dataset APIs and supported patterns instead.

## Avoid Side Effects Inside Transformations

Operations such as writing to a database inside a map operation or incrementing counters can behave unexpectedly due to retries or replanning. Call external services in a controlled manner, outside of row-level transformations.

## Avoid Workflows That Require Huge Result Materialization

If downstream processes need data, write results to a Data 360 object (DLO or DMO) instead of by using `collect()`. Large result sets can cause memory issues and performance problems.

## Performance Differs from In-Process Spark

Data 360's execution environment has different performance characteristics from in-process Spark. Extra serialization and network overhead mean that chatty patterns (many tiny actions) can hurt performance more than in in-process Spark. Design your code for efficient batch operations. Performance when you run locally with the Salesforce CLI can differ from performance when the same code runs in production in Data 360.

## Schema Debugging Isn't Free

Even `printSchema()` or schema analysis can trigger resolution paths that present issues such as duplicate columns earlier than you expect. These operations have performance implications in the Data 360 execution environment.

## See Also

- [Write and Validate Custom Scripts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/author-custom-script.md)
- [Call External Services in Code Extension Scripts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-external-callout-in-custom-script.md)
