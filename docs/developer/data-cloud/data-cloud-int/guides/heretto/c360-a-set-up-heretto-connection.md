---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff74c46b3a71c21c1aa9ca69ed4852d777f4adbbab99f6686e71778b42ce88ee
title: Set Up a Heretto Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/heretto/c360-a-set-up-heretto-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-heretto-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 655c853e2ee4e20f80539f018e1107b797362759e4e0063082e3ca133555ad4f
products:
  - Data 360
---
# Set Up a Heretto Connection

Set up the Heretto connection as the first step to importing your Heretto content into Data 360. After you create the connection, create an [Unstructured Data Lake Object (UDLO)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-heretto-udlo.md) to complete the dataflow.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

**note:** It's your obligation to make sure that you have the rights to the data collected with this feature. Salesforce disclaims all liability with respect to such data collected.

Before you begin:

- Verify that you’ve [Created a Staging Area](https://developer.salesforce.com/docs/data/data-cloud-int/c360-a-staging-area.md#create-a-staging-area) and saved your username and hostname.

1. In Data 360, click **Setup**, and select **Data Cloud Setup**.
2. Under **External Integrations**, select **Other Connectors**.
3. Click **New**.
4. Select **Heretto** and enter a **Connection Name** and an **API Name** (Data 360 requires both).
5. In the **Staging Area** dropdown, select the staging area you created in [Working with a Staging Area](https://developer.salesforce.com/docs/data/data-cloud-int/c360-a-staging-area.md#create-a-staging-area).
6. Click **Test Connection**.
   - Data 360 verifies that the connection to the staging area is successful.
   - Follow the instructions on the screen if the connection fails.
7. After the connection test passes, **Save** your changes.

## Next Steps

[Create a Heretto Unstructured Data Lake Object](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-heretto-udlo.md)

[Heretto Connector Limitations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-heretto-connector-limitations.md)
