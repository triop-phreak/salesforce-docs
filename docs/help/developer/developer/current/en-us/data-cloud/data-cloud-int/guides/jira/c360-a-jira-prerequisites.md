---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e091f8b66624fb1ce60214c7f9a82bf753611d51fcecfa1de07272865b92783
title: Prepare Your Jira Structured Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/jira/c360-a-jira-prerequisites.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-jira-prerequisites.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c9b8d97bf4671b5e9e950796c6eaf296e5566cedfebf5a1663244729a25c110
products:
  - Data 360
---
# Prepare Your Jira Structured Connection

Before you connect Jira to Data 360, gather the required information and perform these preliminary actions in Jira and Salesforce.

## Gather Info in Jira

1. Locate your Jira site URL. The URL ends with .atlassian.net (for example, yourcompany.atlassian.net).
2. Identify the Jira username for the account being used for the connection. Use an account with the necessary permissions to access the required data.

## Authorize Access to Jira

1. Choose either Jira's OAuth credentials or tokens as the authentication method. This is how you grant Salesforce permission to access Jira. Methods can vary depending on the Jira product you have.
   1. To generate tokens, see Atlassian's personal access token (PAT) guide for [Jira Data Center](https://confluence.atlassian.com/enterprise/using-personal-access-tokens-1026032365.html) or the API token guide for [Jira Cloud](https://support.atlassian.com/atlassian-account/docs/manage-api-tokens-for-your-atlassian-account/).
   2. To create OAuth credentials, see Atlassian's OAuth guide for [Jira Data Center](https://developer.atlassian.com/server/jira/platform/oauth/) or [Jira Cloud](https://developer.atlassian.com/cloud/oauth/#oauth-2-0-documentation). Then, regardless of your Jira product, next, [create external credentials for the Jira connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-jira-cred.html) in Salesforce.
2. Verify the Jira account used for the connection has the necessary permissions to access the required data.
3. Add the Data Cloud [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your Jira allowlist, if your Jira instance restricts access by IP address. You may need your Jira administrator's assistance to do this.

After gathering this information and completing these actions in Jira, you can start setting up your [Jira connection in Salesforce.](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-jira-connection.html)

## Next Step

- [Create External Credentials for the Jira Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-jira-cred.md)
