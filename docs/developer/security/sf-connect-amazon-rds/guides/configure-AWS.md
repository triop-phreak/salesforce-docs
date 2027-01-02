---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4846263d28d917dab18e2ac6df907a6f6628979a53880c8fe670ba551665a66b
title: Configure Your AWS Account to Integrate Amazon RDS via Salesforce Connect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/sf-connect-amazon-rds/guides/configure-AWS.md
canonical_url: https://developer.salesforce.com/docs/platform/sf-connect-amazon-rds/guide/configure-AWS.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aacbdad6516cfced6eb224e5018862a76ef8f869934a4b13d5854e2a34a6da94
products:
  - Salesforce Platform
---
# Configure Your AWS Account to Integrate Amazon RDS via Salesforce Connect

The high-level configuration steps to connect and integrate data from Amazon RDS into Salesforce are grouped into setup tasks to be performed in AWS and in Salesforce.
We recommend that you follow this simple yet complete example configuration to understand the relevant concepts. You can then use these patterns to solve your target use cases.

[Setup Tasks to Configure AWS](https://developer.salesforce.com/docs/platform/sf-connect-amazon-rds/guide/setup-AWS.md)

1. Obtain an AWS account.
2. Run the CloudFormation template.
3. Note the database name and credentials in Secrets Manager.
4. Validate the Amazon RDS configuration.
5. Test the AppSync’s connection to the database.
6. Validate AppSync API’s authentication settings.

[Setup Tasks to Configure Salesforce](https://developer.salesforce.com/docs/platform/sf-connect-amazon-rds/guide/setup-SF.md)

1. Obtain access to a Salesforce org.
2. Define a Named Credential.
3. Create an external data source and external objects.
4. Surface Amazon RDS data in Salesforce UI.
