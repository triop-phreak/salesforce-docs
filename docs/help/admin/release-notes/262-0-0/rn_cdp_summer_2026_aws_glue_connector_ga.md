---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7181f271e03a3a647fa486fb5650a48914443e0f22e35e77db8c20872bb35f66
title: Federate Data from AWS Glue Data Catalog (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_summer_2026_aws_glue_connector_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_summer_2026_aws_glue_connector_ga.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f34c5debb89459d792b774a52b3501d0c751cfc80d53f34d144471fb10c1921
description: Use the AWS Glue Data Catalog connector to federate data from either Glue-managed Apache Iceberg tables or Glue-managed AWS S3 tables. The pattern of data federation used is called file federation. This connector is now generally available.
products:
  - Cross Cloud
release: "262"
---
# Federate Data from AWS Glue Data Catalog (Generally Available)

Use the AWS Glue Data Catalog connector to federate data from either Glue-managed Apache Iceberg tables or Glue-managed AWS S3 tables. The pattern of data federation used is called file federation. This connector is now generally available.

**Where:** This change applies to Data Cloud Developer, Enterprise, Performance, and Unlimited editions. Not available in Government Cloud.

**When:** This functionality is available starting in June 2026.

**How:** In Data Cloud Setup, under Other Connectors, create a connection using the AWS Glue File Federation connector. Then in Data Streams, select the connection as your source.

#### See Also

- [_Salesforce Developers_: AWS Glue Data Catalog Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awsglue-connector.html)