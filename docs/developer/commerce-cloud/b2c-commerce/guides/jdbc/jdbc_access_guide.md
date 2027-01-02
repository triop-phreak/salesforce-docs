---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d74f6546e3345c490a5fb3e93cc1f5e1484af1dc753e03b8ebdaa9bd7a5c70c4
title: Setting Up the B2C Commerce Intelligence JDBC Driver
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_access_guide.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_access_guide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a08c089542fba1bf838a691c8f7bd7716de984926ad8cef659306147ae18cc4
products:
  - B2C Commerce
---
# Setting Up the B2C Commerce Intelligence JDBC Driver

This section describes how to configure your JDBC driver and connect it to the B2C Commerce Data Warehouse. The B2C Commerce Data Warehouse is a centralized data repository that stores and organizes B2C Commerce transactional data, customer interactions, and business metrics in a structured format optimized for analytics and reporting. It serves as the foundation for the Commerce Intelligence JDBC Driver, providing access to pre-aggregated business data through standardized SQL queries.

The data warehouse contains:

- Fact tables (for example, line items, orders, payments, inventory snapshots)
- Dimension tables (for example, products, customers, sites, dates, geographies)
- Aggregate tables (for example, daily sales summaries, search analytics, promotion performance)

This architecture enables business users to perform complex analytics on e-commerce data, supporting use cases like sales analytics, customer behavior analysis, inventory optimization, and marketing campaign effectiveness measurement.

## Roles and Permissions

1. **Account Setup**: Your current account typically has the necessary permissions to access data using the JDBC driver. No additional roles are required.
2. **Role**: Salesforce Commerce API
3. **Tenant Filter**: To authenticate successfully, you must add the appropriate tenant filter. Specify multiple tenant IDs as needed.

## Download and Install the Driver

The Commerce Intelligence JDBC Driver enables seamless connectivity to your B2C Commerce data warehouse through a JDBC interface, ensuring compatibility with various SQL editors and data visualization tools.

### Download Options

There are **two ways** to download the Commerce Intelligence JDBC Driver:

#### 1. From GitHub

Download the latest version directly from the [Salesforce Commerce Cloud GitHub Repository](https://github.com/forcedotcom/salesforce-commerce-intelligence-jdbc). For detailed installation steps, refer to the `README` file in the repository.

**note:** Authentication steps may be required to access the repository. This documentation will be updated with detailed instructions on how to authenticate and download the driver.

#### 2. As a Maven Dependency

Include the driver as a Maven dependency in your Java project. This is helpful if you're building a custom application and want to manage dependencies via Maven.

Add the following to your `pom.xml`:

```xml
<dependency>
    <groupId>com.salesforce.commerce.intelligence.jdbc.client</groupId>
    <artifactId>cip-client-dataconnector</artifactId>
    <version>[VERSION]</version> <!-- Replace with the latest version -->
</dependency>
```

Find the latest version on [Maven Repository](https://mvnrepository.com/artifact/com.salesforce.commerce.intelligence.jdbc.client/cip-client-dataconnector).

For demonstration purposes, this document uses **DBeaver** as an example SQL editor. However, the Commerce Intelligence JDBC Driver is compatible with any JDBC-compliant tool, such as SQL Workbench, DataGrip, or custom Java applications.

## Using the Driver in DBeaver

To use the driver in DBeaver:

1. Open DBeaver.
2. Go to **Database → Driver Manager**.
3. Click **New**.
4. Enter the Driver Name (for example, "CommerceIntelligenceDriver").
5. Specify the Driver Class: `com.salesforce.commerce.intelligence.jdbc.client.CIPDriver`.
6. Add the Driver JAR:
   1. Click the **Libraries** tab.
   2. Click **Add File**, and select the driver JAR file you downloaded.
   3. Click **Find Driver**.
7. Click **OK**.
8. Create a database connection:
   1. Navigate to **Database → New Database Connection**.
   2. Select the driver you registered and click **Next**.

## Connection Properties

**note:** Use the JDBC Driver connection to access analytics data used for Reports and Dashboards. It doesn't establish a connection to your B2C commerce instance or to Business Manager, and it can't be used to modify your live site.

The following properties must be configured to connect to your B2C Commerce data warehouse:

| Property     | Description                                                                                                                                                                                                             | Type   | Required | Example                                                                                  |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | -------- | ---------------------------------------------------------------------------------------- |
| **JDBC URL** | Specifies the B2C Commerce database connection string, including the target instance. Replace the `{your_instance_id}` placeholder with your actual TenantId, which uniquely identifies your tenant's data environment. | String | Yes      | `jdbc:salesforcecc://jdbc.analytics.commercecloud.salesforce.com:443/{your_instance_id}` |
| **Username** | The Client ID provided by your Account Manager.                                                                                                                                                                         | String | Yes      | `your-client-id`                                                                         |
| **Password** | The Client Secret provided by your Account Manager.                                                                                                                                                                     | String | Yes      | `your-client-secret`                                                                     |

## Connecting to Non-Production Environments

Starting with B2C Commerce release 26.1, the B2C Commerce Intelligence JDBC Driver supports connections to non-production B2C Commerce environments. Supported non-production instances include:

- On-demand sandboxes (ODS)
- Development instances
- Staging instances
- Production instances in designated test realms (realms not serving live traffic)

### Enable Non-Production Access

To use the JDBC driver with a non-production instance, turn on the **Enable Reports & Dashboards Data Tracking** feature switch in Business Manager. For instructions, see [Set Feature Switches (Toggles) in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_feature_switches.htm&type=5). After turning on the feature switch, wait up to 2 hours for provisioning to complete.

### Non-Production JDBC URL

For non-production environments, use the non-production JDBC URL instead of the production URL:

| Environment    | JDBC URL                                                                                     |
| -------------- | -------------------------------------------------------------------------------------------- |
| Production     | `jdbc:salesforcecc://jdbc.analytics.commercecloud.salesforce.com:443/{your_instance_id}`     |
| Non-Production | `jdbc:salesforcecc://jdbc.stg.analytics.commercecloud.salesforce.com:443/{your_instance_id}` |

Replace `{your_instance_id}` with your actual instance identifier (for example, `bjnl_dev` or `bjnl_stg`).

**note:** The Real-Time Performance dashboard and Einstein Dashboard data aren't available for non-production instances.

## Java Example: Using the JDBC Driver

Use the Commerce Intelligence JDBC Driver directly in your Java applications. The following sample code demonstrates how to connect and query your B2C Commerce data:

```java
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

public class JDBCExample {
    public static void main(String[] args) {
        String jdbcUrl = "jdbc:salesforcecc://jdbc.analytics.commercecloud.salesforce.com:443/bjnl_prd"; // Replace with your actual JDBC URL
        String username = "your-client-id"; // Replace with your Client ID
        String password = "your-client-secret"; // Replace with your Client Secret

        try {
            // Load the JDBC driver explicitly
            Class.forName("com.salesforce.commerce.intelligence.jdbc.client.CIPDriver");

            try (Connection connection = DriverManager.getConnection(jdbcUrl, username, password)) {
                System.out.println("Connection established successfully!");

                String query = "SELECT * FROM your_table_name"; // Replace with your actual query
                try (PreparedStatement preparedStatement = connection.prepareStatement(query);
                     ResultSet resultSet = preparedStatement.executeQuery()) {

                    while (resultSet.next()) {
                        System.out.println("Column 1: " + resultSet.getString(1));
                        System.out.println("Column 2: " + resultSet.getString(2));
                        // Add more columns as needed
                    }
                }
            }
        } catch (ClassNotFoundException e) {
            System.err.println("JDBC Driver not found. Ensure the Commerce Intelligence Driver JAR is in the classpath.");
            e.printStackTrace();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
```

## Best Practices

Keep these best practices in mind when issuing queries to B2C Commerce.

1. Use an index column with your queries to make sure performance is optimal.
2. Rewrite your query against an aggregate table whenever possible because queries that target aggregate tables are significantly faster.
3. Never run queries like `SELECT * FROM <TABLE>` against tables with thousands of rows.
4. Design data extraction by using incremental processing techniques to retrieve data from large datasets in multiple batches. Primary keys generated with sequence numbers allow for incremental extraction of data.
5. Avoid `SELECT *` in JDBC queries. List only the columns you need so that queries remain stable when table schemas change.
6. Use `LOWER()` to normalize search terms in SQL and make results match SFCC dashboards.

## Non-Functional Requirements (NFR)

The following non-functional limits and behaviors apply when using the B2C Commerce Intelligence connector. Review these carefully to avoid unexpected errors or interruptions:

### Query Execution Timeout

- Queries have a maximum execution time of **30 minutes**.
- Any query exceeding this limit will be automatically terminated.
- To avoid timeouts, optimize your queries using indexing, aggregations, and batching techniques.

### Case Sensitivity

- SQL queries are **case-sensitive**.
- Make sure all **table and column names match the exact casing** used in the schema documentation.

### Quota Limit

- Download up to **25 GB of data per day** through the JDBC driver.
- The quota **resets daily at 12:00 AM UTC**.
- Once the limit is reached, further queries will be blocked until the quota resets.

### Rate Limit

- Execute up to **10 queries per minute**.
- Each query that returns **more than 450,000 rows** will count as **multiple queries** toward this limit.
- For example, a query that returns 900,000 rows will count as 2 queries.
- If you exceed the rate limit, additional queries will be temporarily throttled.

## Sample Queries

Here are some sample queries:

```sql
--
-- Sales Trend Query
--
SELECT
 "submit_date",
 SUM("num_orders") AS orders,
 SUM("num_units") AS units,
 SUM("std_revenue") AS gmv,
 SUM("std_total_discount") AS discounts,
 SUM("std_shipping") AS shipping,
 SUM("std_tax") AS tax
FROM
 "ccdw_aggr_sales_summary"
WHERE
 "submit_date" between ? AND ?
GROUP BY "submit_date"
ORDER BY "submit_date" DESC
```

```sql
---
--- Geography Analysis (Shipping Region)
---
SELECT
 g."region_name" AS region,
 SUM(quantity) AS units
FROM
 "ccdw_fact_line_item" AS li,
 "ccdw_dim_geography" AS g
WHERE
 li."shipping_geography_id" = g."region_id" AND
 li."utc_submit_timestamp" between ? AND ?
GROUP BY g."region_name"
```

```sql
---
--- Top Search Terms (Conversion)
---
SELECT
 sc."query" AS query,
 SUM(sc."num_searches") AS searches,
 SUM(sc."num_orders") AS search_orders,
 SUM(sc."std_revenue") AS search_gmv
FROM
 "ccdw_aggr_search_conversion" sc
WHERE
 sc."search_date" between ? AND ?
GROUP BY sc."query"
ORDER BY 2 DESC
```

## Frequently Asked Questions

**Why do my custom queries give different results than the standard CC Reports and Dashboards (CCAC) reports?**

When analyzing search data, you might see discrepancies when comparing results from the data warehouse tables accessed via the JDBC driver and reports viewed in CC Reports and Dashboards (CCAC). If you attempt to reproduce a specific CCAC report metric using a direct table query, be aware that your results might not align with the dashboard figures due to underlying proprietary logic. We recommend using established table definitions for custom reporting while acknowledging that reproducing proprietary dashboard metrics isn't supported.

**Is there any difference in data availability (time) in Reports and Dashboards vs via JDBC driver?**

No. Data will be available at the same time in Reports and Dashboards as well as JDBC driver.

**Do you plan to make more data available for access through JDBC driver?**

Yes, more information will be shared closer to release time.
