---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3f7c7f1c67cd98df9dd2ee3ea972a27bc0ac7e1af55c1a774b9bd6efe381b5e
title: Monitor Your GraphQL API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/sf-connect-amazon-rds/guides/monitor-API.md
canonical_url: https://developer.salesforce.com/docs/platform/sf-connect-amazon-rds/guide/monitor-API.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e96c1403995ea8f2ec35be02e8d504dd0f2e240a53ca613e84e4c2a483555d6b
products:
  - Salesforce Platform
---
# Monitor Your GraphQL API

To monitor your Amazon AppSync GraphQL API, turn on logging to Amazon CloudWatch Logs. For details, see [Amazon AppSync: Monitoring and Logging](https://docs.aws.amazon.com/appsync/latest/devguide/monitoring.html).

You can use CloudWatch metrics to monitor and provide alerts about specific events that can result in HTTP status codes.

- `4XXError`. For example, `401` or `403`.
  - Indicates an issue with the client configuration. To check Salesforce authentication settings, refer to [Set Up Salesforce Connect to Access Amazon RDS Data](https://developer.salesforce.com/docs/platform/sf-connect-amazon-rds/guide/setup-AWS.md).
  - Contact Support, if necessary.
- `5XXError`. For example, `500`.
  - Indicates an issue on the server side with Amazon AppSync, the resolver, or the database.
  - Contact AWS support.
