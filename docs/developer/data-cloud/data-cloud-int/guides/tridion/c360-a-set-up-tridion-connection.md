---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4219ecef549a3a2de72cb53163b92f794ee1c3daed7b363da093e4f9dd08019
title: Set Up a Tridion Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/tridion/c360-a-set-up-tridion-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-tridion-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06f2516962e5766fc1ce2358e1d2fcccaff3dec25a96b551fb8d93aada0f5273
products:
  - Data 360
---
# Set Up a Tridion Connection

Set up the Tridion connection as the first step to importing your Tridion content into Data 360. After you create the connection, create an [Unstructured Data Lake Object (UDLO)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-tridion-udlo.md) to complete the dataflow.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

**note:** It's your obligation to make sure that you have the rights to the data collected with this feature. Salesforce disclaims all liability with respect to such data collected.

Before you begin:

- Verify that you’ve [Created a Staging Area](https://developer.salesforce.com/docs/data/data-cloud-int/c360-a-staging-area.md#create-a-staging-area) and saved your username and hostname.

1. In Data 360, click **Setup**, and select **Data Cloud Setup**.
2. Under **External Integrations**, select **Other Connectors**.
3. Click **New**.
4. Select **Tridion** and enter a **Connection Name** and an **API Name** (Data 360 requires both).
5. In the **Staging Area** dropdown, select the staging area you created in [Working with a Staging Area](https://developer.salesforce.com/docs/data/data-cloud-int/c360-a-staging-area.md#create-a-staging-area).
6. Click **Test Connection**.
   - Data 360 verifies that the connection to the staging area is successful.
   - Follow the instructions on the screen if the connection fails.
7. After the connection test passes, **Save** your changes.

## Next Steps

[Create a Tridion Unstructured Data Lake Object](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-tridion-udlo.md)

[Tridion Connector Limitations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-tridion-connector-limitations.md)
