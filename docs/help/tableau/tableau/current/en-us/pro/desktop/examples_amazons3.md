---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a04f6332bbfc4628a9552e900a1f69ac98a2db91c6610675dcc3e8cd988ad732
title: Amazon S3 (deprecated)
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_amazons3.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_amazons3.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb2cae3ee9b020ccbb447970a9b62450e76ebf38adba7f6ebd2934dc23766289
description: Connect Tableau to the driverless Amazon S3 connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Skip to main content](#main-content)

# Amazon S3 (deprecated)

> [!IMPORTANT]
> 
> This Amazon S3 connector is deprecated as of November 2026 and will be retired in a future release. See [Amazon S3 (deprecated)](#) for information on using the new Amazon S3 connector.

This article describes how to connect Tableau to the driverless Amazon S3 connector and set up the data source.

## Before you begin

Before you begin, gather the following connection information:

- The AWS region of your S3 bucket.
- The S3 bucket name.
- Your AWS IAM access key for your S3 bucket (key ID and secret access key).

### Permissions

Make sure that your AWS IAM user has read permissions for your S3 bucket.

### Recommendations

These recommendations can help increase performance:

- The client is running in an AWS environment (for example, Tableau Server installed in an EC2 instance or using Tableau Cloud).
- Same region access has better performance than cross region bucket support. Cross region buckets may have additional costs due to data egress fees.

### Make the connection and set up the data source

1. Start Tableau and under **Connect**, select **Amazon S3** from the list of **Additional** **Connectors**.
2. Select **Install and Restart Tableau** to install the connector.
3. After Tableau restarts go to **Connect**, and then select **Amazon S3** from the list of installed connectors.
4. Enter your Bucket Region, Bucket Name, Access Key ID, and Secret Access Key.
5. Select **Sign In**.
6. In the contents of your bucket, select a file you want to connect to.
7. Select **Connect.**

### Set up the data source

Complete the following steps to set up the data source.

1. (Optional) Select the default data source name at the top of the page.
2. Enter a unique data source name for use in Tableau.
3. Drag one or more files you want to connect to from the left pane into the canvas.
4. To start your analysis, select the Sheet 1 tab.

### Union your data

You can union files from your S3 bucket. For more information about union, see [Union Your Data](https://help.tableau.com/current/pro/desktop/en-us/union.htm).

**Wildcard unions**

To perform a wildcard union with files in subfolders, the root folder or bucket must have at least one file included in the union that matches the structure of the files in subfolders. This file is the first file that you connect to when creating the union.

Wildcard union works for CSV files but isn't supported for Excel files.

### Known issues and limitations

The following sections have known issues and limitations that can affect how successful you’re when using the Amazon S3 connector.

**Note:** This connector isn’t currently supported in Tableau Prep Web Authoring or virtual connections.

**Authentication known issues and limitations**

- Only Amazon IAM user secret key/access key authentication without session token is supported.

**Publishing known issues and limitations**

- Workbooks and data sources must be published using the ‘Embedded password’ authentication option. ‘Prompt user’ isn’t currently supported.

**Union known issues and limitations**

- Only Tableau Desktop supports a wildcard union.
- Web Authoring only supports user-defined manual union (dragging files).
- Wildcard union doesn't support Excel files.

**File type known issues and limitations**

- Parquet, .csv, compressed .gz, and Excel files are supported at this time.
- All data is, by design, imported in string format.
- Only UTF-8 encoding is supported.
- You can’t union or join across multiple file types in a single connection (for example, Parquet & .csv together).
- Only comma-delimited .csv files are currently supported.
- The file size limit is 15gb.
- The cumulative result set of a join or union can’t exceed 15gb.
- Excel files currently can’t exceed ~100 mb due to performance issues with the Excel file parser in the connector.

**Additional Parquet file known issues and imitations**

- Parquet files must be in the format described in our [Hyper API documentation](https://tableau.github.io/hyper-db/docs/sql/external/formats/#external-format-parquet).
- Nested columns and therefore the nested types MAP and LIST aren’t supported.
- The types BSON, UUID, and ENUM aren’t supported.
- The physical type FIXED\_LEN\_BYTE\_ARRAY without any logical or converted type isn’t supported.
- The type DECIMAL is only supported up to 8 bytes (18 decimal digits). Consider using double if you need more than 18 decimal digits.
- The types TIME\_MILLIS and TIME\_NANOS aren’t supported. Consider using TIME\_MICROS instead.
- The deprecated BIT\_PACKED encoding isn’t supported. No recent Parquet files should use this encoding, as it’s deprecated for over half a decade.
- The DELTA\_LENGTH\_BYTE\_ARRAY encoding and the recent BYTE\_STREAM\_SPLIT encoding aren’t supported, as they aren’t written by any library.
- Supported compressions are SNAPPY, GZIP, ZSTD, and LZ4\_RAW.

**Connecting to Data in China Regions**

Starting in version 2.1.4 of the Amazon S3 connector, connecting to data in AWS China regions is possible, with these limitations:

- Tableau Desktop, Tableau Server, and Tableau Cloud can connect to Excel files with no restrictions.
- CSV and parquet files aren’t accessible in Tableau Desktop and Tableau Cloud.
- Tableau Server can be configured to access CSV and parquet files using this TSM command:
    
    tsm configuration set -k hyper.external\_allow\_custom\_endpoints -v 1 --force-keys

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.

- [Optimizing Your Amazon Redshift and Tableau Software Deployment for Better Performance](https://www.tableau.com/asset/optimize-tableau-amazon-redshift-deployment-whitepaper) - Tableau whitepaper (registration or log in required)
- [Explore Big Data Analytics with Amazon Redshift](https://www.tableau.com/learn/webinars/webinar-explore-big-data-analytics-amazon-redshift) - Tableau on-demand webinar (registration or log in required)