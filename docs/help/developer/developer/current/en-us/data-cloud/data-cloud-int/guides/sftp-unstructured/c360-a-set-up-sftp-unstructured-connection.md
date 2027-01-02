---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dac82366e2b517df49960652ede84e1045049ce1a14190ba8c720b55471ff0c
title: Set Up a SFTP Unstructured Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/sftp-unstructured/c360-a-set-up-sftp-unstructured-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-sftp-unstructured-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d73298eed1be9441e968d20bae2740aea09f7a82e2c558bbf31fad72c546fda
products:
  - Data 360
---
# Set Up a SFTP Unstructured Connection

Set up the SFTP Unstructured connection as the first step to importing your SFTP Unstructured content into Data 360. After you create the connection, create an [Unstructured Data Lake Object (UDLO)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-sftp-unstructured-udlo.md) to complete the dataflow.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

**note:** It's your obligation to make sure that you have the rights to the data collected with this feature. Salesforce disclaims all liability with respect to such data collected.

Before you begin:

- Verify that you’ve [Created a Staging Area](https://developer.salesforce.com/docs/data/data-cloud-int/c360-a-staging-area.md#create-a-staging-area) and saved your username and hostname.

1. In Data Cloud, click **Setup**, and select **Data Cloud Setup**.
2. Under **External Integrations**, select **Other Connectors**.
3. Click **New**.
4. Select **SFTP Unstructured** and enter a **Connection Name** and an **API Name** (Data 360 requires both).
5. In the **Staging Area** dropdown, select the staging area you created in [Working with a Staging Area](https://developer.salesforce.com/docs/data/data-cloud-int/c360-a-staging-area.md#create-a-staging-area).
6. Click **Test Connection**.
   - Data 360 verifies that the connection to the staging area is successful.
   - Follow the instructions on the screen if the connection fails.
7. After the connection test passes, **Save** your changes.

## Next Steps

[Create a SFTP Unstructured Data Lake Object](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-sftp-unstructured-udlo.md)

[SFTP Unstructured Connector Limitations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-sftp-unstructured-connector-limitations.md)
