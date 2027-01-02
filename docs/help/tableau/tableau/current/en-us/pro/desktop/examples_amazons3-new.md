---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21255710c329d1433962c46c533d69003f57073dcf9303a465857ac1b02b86b5
title: Amazon S3
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_amazons3-new.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_amazons3-new.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b437a2927529935452ba4effa039d116e8f2f628b92b8b7778d9fdbda9074e2a
description: Connect Tableau to the driverless Amazon S3 connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Skip to main content](#main-content)

# Amazon S3

The Amazon S3 connector connects Tableau to Parquet and delimited text files stored in Amazon Simple Storage Service (Amazon S3) buckets. Use it to analyze files that land in S3, such as daily exports or data lake files, without loading them into a database first. You can sign in with an AWS access key, or with OAuth through your identity provider, which gives Tableau temporary AWS credentials instead of stored keys. The connector supports live connections and extracts, and it's built into Tableau, so there's nothing to install.

> [!IMPORTANT]
> 
> The legacy Amazon S3 connector,[Amazon S3 (deprecated)](https://help.tableau.com/current/pro/desktop/en-us/examples_amazons3.htm), will be retired in a future version. It is a separate connector from the one described here. To keep using workbooks and data sources built with the legacy connector, connect them to this Amazon S3 connector.

## Before you begin

Gather the following connection information before you connect:

- **Bucket region:** the AWS Region of the bucket, for example us-east-1 or eu-west-2. Tableau doesn't detect the region, so it must match the bucket's Region.
- **Bucket name:** the name of the bucket. To start in a folder or connect to one file, add the path after the bucket name. For more information, see Connect to a folder or a single file.
- **Authentication method**. The Amazon S3 connector supports these methods:
    
    - **Access Key and Secret:** the access key ID and secret access key of an AWS Identity and Access Management (IAM) user.
    
    - **OAuth:** sign in with your organization's identity provider. You need the Amazon Resource Name (ARN) of the AWS IAM role to use, and a Tableau administrator must set up OAuth for Amazon S3 first. For more information, see Sign in to Amazon S3 with OAuth.

## Permissions

The IAM user or role needs permission to list the bucket and read its files: the `s3:ListBucket` permission on the bucket and the `s3:GetObject` permission on the files.

## Supported files

Tableau reads these file types, based on the file extension:

- Parquet files (`.parquet`)
- Delimited text files (`.csv`, `.txt`, `.tsv`, and `.tab`)

Excel files, compressed files such as `.gz` and `.zip`, and JSON files are not supported. The file list on the data source page shows `.csv`, `.txt`, and `.parquet` files. To connect to a `.tsv` or `.tab` file, enter its full path in Bucket name.

## Recommendations

For the best performance, run Tableau in AWS in the same Region as the bucket, for example: Tableau Server on Amazon Elastic Compute Cloud (Amazon EC2). Reading a bucket in a different Region is slower and AWS might charge for data transfer out of the Region.

## Connect to Amazon S3 and set up the data source

1. Start Tableau and under Connect, select Amazon S3. For a complete list of data connections, select More under **To a Server**.
2. In Bucket region, enter the bucket's AWS Region.
3. In Bucket name, enter the bucket name, or a bucket and folder path.
4. In Authentication, select Access Key and Secret or OAuth:
    
    - For Access Key and Secret, enter Access key ID and Secret access key.
    - For OAuth, select your identity provider in Sign in using, and enter the role's ARN in AWS Role ARN.
5. Select Sign In. If you selected OAuth, sign in to your identity provider in the browser window that opens.

If Tableau can't connect, check the Region, the bucket name, and the credentials. For more information, see [Troubleshoot Amazon S3 connections](#Troubleshoot_S3) below.

### Set up the data source

On the data source page, do the following:

1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
2. In the left pane, find the file you want. Files are listed by their full path in the bucket, for example `sales/2026/orders.csv`. To find a file, enter part of its name in the search box.
3. Drag a file to the canvas. To add more files, drag them to the canvas and create relationships, or union them.
4. Select the sheet tab to start your analysis.

### Connect to a folder or a single file

The Bucket name field controls which files Tableau lists. Tableau accepts these forms:

- `my-bucket` or `s3://my-bucket`: lists the files in the whole bucket, including all folders.
- `my-bucket/sales/`: lists only the files under the `sales/` folder and its subfolders.
- `my-bucket/sales/orders.csv`: connects to that one file without listing the bucket.

Tableau lists up to 10,000 files. To work with a bucket that holds more files, enter a folder path to narrow the list. Bucket names must be 3 to 63 characters, using lowercase letters, numbers, periods, and hyphens.

## Sign in to Amazon S3 with OAuth

With OAuth, users sign in through your organization's identity provider instead of storing an AWS access key in Tableau. After the user signs in, Tableau sends the identity provider's ID token to AWS Security Token Service (AWS STS), which uses `AssumeRoleWithWebIdentity` to return temporary credentials for the IAM role in AWS Role ARN. The temporary credentials are valid for one hour, and Tableau requests new ones each time it connects. OAuth for Amazon S3 is available starting in Tableau 2026.3.

### OAuth requires setup in AWS and in Tableau before users can sign in:

- **In AWS**: create an IAM role that trusts your identity provider for web identity federation and has read access to the bucket.
- **In your identity provider**: create an application for Tableau that issues an ID token (the `openid` scope) and a refresh token.
- **In Tableau**: a Tableau administrator adds the identity provider as a custom OAuth configuration for Amazon S3. The configuration ID must start with `custom_`. In Tableau Desktop, save the OAuth configuration file in the `OAuthConfigs` folder of your My Tableau Repository, and then restart Tableau. In Tableau Server and Tableau Cloud, the administrator adds the configuration to the site.

When no OAuth configuration exists, Sign in using shows OAuth is not configured, and you can't sign in with OAuth.

When you publish a workbook or data source that uses OAuth, embed the credentials so that scheduled extract refreshes can sign in without a user.

### How Tableau reads files from Amazon S3

Tableau reads each file as a table and chooses the format from the file extension.

#### Delimited text files

For delimited text files, Tableau reads a sample of about the first 1,000 lines to detect the field separator, the text qualifier, whether the first row holds field names, and the data type of each field. Fields can be detected as numbers, dates, dates and times, true and false values, or text. Dates are read using the date order of your locale, such as month, day, year. When a value doesn't match its field's detected type, Tableau reads it as null. Use UTF-8 encoded files.

To change how Tableau reads a text file, select the drop-down arrow on the table on the canvas, and then select Text File Properties. You can set:

- Field separator: Automatic, Comma, Tab, Semicolon, Space, Vertical Bar, or Other.
- Text qualifier: the character that encloses values, or None.
- Character set and Locale.
- Field names are in first row or Generate field names automatically.

Text file properties are available starting in Tableau 2026.3.

#### Parquet files

Tableau reads the column names and data types stored in each Parquet file. Parquet files must use the format described in Parquet in the [Hyper API documentation](https://tableau.github.io/hyper-db/docs/sql/external/formats/#external-format-parquet). These Parquet features aren't supported:

- Nested columns, and the nested types MAP and LIST.
- The types BSON, UUID, and ENUM.
- The physical type FIXED\_LEN\_BYTE\_ARRAY without a logical or converted type.
- DECIMAL values larger than 8 bytes (18 decimal digits). Use double for more digits.
- The types TIME\_MILLIS and TIME\_NANOS. Use TIME\_MICROS instead.
- The BIT\_PACKED, DELTA\_LENGTH\_BYTE\_ARRAY, and BYTE\_STREAM\_SPLIT encodings.

Supported compressions are SNAPPY, GZIP, ZSTD, and LZ4\_RAW.

### Union files from a bucket

You can union files that have the same structure, such as one file per day. For more information about union, see [Union Your Data](https://help.tableau.com/current/pro/desktop/en-us/union.htm).

- **Manual union**: drag each file into the union. Available in Tableau Desktop and in web authoring.
- **Wildcard union**: union every file that matches a pattern, such as `orders_*.csv`. Available in Tableau Desktop only. Tableau matches the pattern against the files in the bucket or folder entered in Bucket name, up to 10,000 files.

### Use live connections and extracts

The Amazon S3 connector supports live connections and extracts. A live connection reads the files from S3 each time a view needs data, so views always show the current files. An extract copies the data into Tableau, which is usually faster for large or frequently used files. Refresh the extract on a schedule to pick up new data. Initial SQL isn't supported.

### Use Amazon S3 in Tableau Prep

In Tableau Prep, use Amazon S3 as an input to a flow. To write flow output to S3, select Amazon S3 (Output Only) as the output location. The output connector writes CSV or Parquet files and supports Access Key and Secret only.

### Known limitations

The Amazon S3 connector has these limitations:

- **Credentials**: only access keys and OAuth are supported. You can't enter temporary AWS credentials or a session token directly, and Tableau doesn't use instance profiles or the AWS default credential chain. AWS IAM Identity Center isn't supported.
- **Regions and endpoints**: AWS China Regions aren't supported. S3-compatible storage from other providers and custom endpoints aren't supported.
- **Files**: Excel, compressed, and JSON files aren't supported. Tableau lists up to 10,000 files per connection.
- **Tableau Cloud**: Tableau Cloud reads up to 15 GB from a file.
- **Tableau Public and Tableau Reader**: the connector isn't available.

## Troubleshoot Amazon S3 connections

### Failed to list bucket files, AWS HTTP error: 403

AWS denied access. For Access Key and Secret, check that the keys are correct and active, and that the IAM user has the s3:ListBucket and s3:GetObject permissions. For OAuth, check the role in AWS Role ARN, its trust relationship with your identity provider, and its permissions. Also check that Bucket region matches the bucket.

### Failed to list bucket files, no bucket provided

Tableau couldn't read Bucket name. Check that the name uses only lowercase letters, numbers, periods, and hyphens, has no spaces or backslashes, and doesn't contain //.

### Failed to list bucket files, no region provided

Enter the bucket's AWS Region in Bucket region, for example us-west-2.

### Failed to list bucket files, no access key id provided

Enter Access key ID and Secret access key, with no spaces before or after them.

### Failed to list bucket files, no secret access key provided

For Access Key and Secret, enter Secret access key. For OAuth, this message means Tableau didn't receive temporary AWS credentials after you signed in. Check AWS Role ARN, the role's trust relationship with your identity provider, and the OAuth configuration.

### Failed to connect to S3 bucket

Tableau couldn't reach the bucket. Check the bucket name and Region, your network connection, and any proxy or firewall between Tableau and AWS.

### OAuth is not configured

No OAuth configuration for Amazon S3 is available. Ask your Tableau administrator to add one. For the requirements, see Sign in to Amazon S3 with OAuth.

### Tableau found no tables to union based on your pattern

No files match the wildcard pattern. Check the pattern and the folder in Bucket name.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.

- [Optimizing Your Amazon Redshift and Tableau Software Deployment for Better Performance](https://www.tableau.com/asset/optimize-tableau-amazon-redshift-deployment-whitepaper) - Tableau whitepaper (registration or log in required)
- [Explore Big Data Analytics with Amazon Redshift](https://www.tableau.com/learn/webinars/webinar-explore-big-data-analytics-amazon-redshift) - Tableau on-demand webinar (registration or log in required)

## Other articles in this section