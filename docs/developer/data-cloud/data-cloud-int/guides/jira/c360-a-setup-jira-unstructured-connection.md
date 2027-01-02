---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c65d6fd030b425a6ca7b96612d1f6cb945026ba07bd686396df26b7b30a4a151
title: Set Up a Jira Unstructured Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/jira/c360-a-setup-jira-unstructured-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-setup-jira-unstructured-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32d3e6694889702136fe3e6bbb30ea6aa8beab27bec3746539ea99e2cf1ec64a
products:
  - Data 360
---
# Set Up a Jira Unstructured Connection (Beta)

Set up a Jira unstructured connection to start the flow of data into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

:::

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

**note:** It’s your obligation to make sure that you have the rights to the data collected using this feature. Salesforce disclaims all liability with respect to such data collected.

**Prerequisites**

Complete the [Prepare Your Jira Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-jira-unstructured-connection.md) steps to gather the necessary Jira account credentials:

- A Jira user’s Email
- A Jira URL
- A Jira user token
- A Jira project key

**To create a connection:**

1. In Data Cloud, click Setup, and select Data Cloud Setup.
2. Under External Integrations, select Other Connectors.
3. Click New.
4. On the Source tab, select Jira Unstructured and click Next.
5. Enter a Connection Name and an API Name for the connector.
6. In the Jira Authentication Details section, enter the authentication information:
   1. For Token, enter the Jira User Token (Atlassian API token).
   2. For Email, enter the Jira User’s email address.
   3. For Domain URL, enter the URL for your Jira site.
7. Select Test Connection.
   The system verifies that the provided authentication values allow a successful connection to Jira.
   If the connection fails, follow the instructions on the screen.
8. After the connection test succeeds, select Save.

## Next Step

- [Create a Jira Unstructured Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-jira-unstructured-data-stream.md)
