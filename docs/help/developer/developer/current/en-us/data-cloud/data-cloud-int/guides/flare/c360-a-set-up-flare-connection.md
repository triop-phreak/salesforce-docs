---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8a6debc410d8ab1abed926115d9d9698044a649e43e88275050dea3e62b5044
title: Set Up a Flare Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/flare/c360-a-set-up-flare-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-flare-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b221298287fd13e3618ef840fa07db690f49c0e2cb1434bb0f4cc15ffe34b703
products:
  - Data 360
---
# Set Up a Flare Connection

Set up the Flare connection as the first step to importing your Flare content into Data 360. After you create the connection, create an [Unstructured Data Lake Object (UDLO)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-flare-udlo.md) to complete the dataflow.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

**note:** It's your obligation to make sure that you have the rights to the data collected with this feature. Salesforce disclaims all liability with respect to such data collected.

Before you begin:

- Verify that you’ve [Created a Staging Area](https://developer.salesforce.com/docs/data/data-cloud-int/c360-a-staging-area.md#create-a-staging-area) and saved your username and hostname.

1. In Data 360, click **Setup**, and select **Data Cloud Setup**.
2. Under **External Integrations**, select **Other Connectors**.
3. Click **New**.
4. Select **Flare** and enter a **Connection Name** and an **API Name** (Data 360 requires both).
5. In the **Staging Area** dropdown, select the staging area you created in [Working with a Staging Area](https://developer.salesforce.com/docs/data/data-cloud-int/c360-a-staging-area.md#create-a-staging-area).
6. Click **Test Connection**.
   - Data 360 verifies that the connection to the staging area is successful.
   - Follow the instructions on the screen if the connection fails.
7. After the connection test passes, **Save** your changes.

## Next Steps

[Create a Flare Unstructured Data Lake Object](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-flare-udlo.md)

[Flare Connector Limitations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-flare-connector-limitations.md)
