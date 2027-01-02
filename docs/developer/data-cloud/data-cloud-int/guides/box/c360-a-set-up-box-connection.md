---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fcd8b4622e20550aa088cef4f1d4a1dd91697ceb13f18ec014197fd0cff1cb5
title: Set Up a Box Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/box/c360-a-set-up-box-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-box-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d15d0ec98582d558fa64e4d9cdf19f36995994f5c1c464621d8281eeec2e6d24
products:
  - Data 360
---
# Set Up a Box Connection

Set up the Box connection to start the flow of data into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

**note:** It’s your obligation to make sure that you have the rights to the data collected using this feature. Salesforce disclaims all liability with respect to such data collected.

Before you begin:

- Verify you have the necessary Box account [credentials](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-your-box-connection.md#collect-box-account-authentication-information).

1. In Data Cloud, click **Setup**, and select **Data Cloud Setup**.
2. Under External Integrations, select **Other Connectors**.
3. Click **New**.
4. On the **Source** tab, select **Box** and click **Next**.
5. Enter a Connection Name and an API Name for the connector (both are required).
6. In the **Authentication** section, enter the information you collected from [Prepare Your Box Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-your-box-connection.md#collect-box-account-authentication-information).
   - Enter the User ID.
   - Enter the Client ID.
   - Enter the Client Secret.
7. Select **Test Connection**.
   - The system verifies if the provided authentication values allow a successful connection to Box.
   - Follow the instructions on the screen if the connection fails.
8. After the connection test passes successfully, select **Save**.

## Next Step

- [Create a Box Unstructured Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-box-unstructured-data-stream.md)
