---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8e92d47abeac1d0c523548be140368d41ba7a33b8641a9f61b7cba382d6553c
title: Set Up a Google Ads Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/googleads/c360-a-set-up-googleads-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-googleads-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a91bcdee94a2bdde4019730239b7d76a1d8c9e6ea1700691af09a0dbc8f2a224
products:
  - Data 360
---
# Set Up a Google Ads Connection

Create a Google Ads connection to use as a data source in Salesforce Data 360.

1. In Data 360, from Setup, click **Data Cloud Setup**.

2. From Setup, in the Quick Find box, enter Other Connectors, and then select **Other Connectors**.

3. Click **New**, and then select **Google Ads**.

4. In Authentication Details, select **Auth Provider** for the named credential.

5. In the next dropdown list, select **Google Ads Data Cloud**.

6. Click **Authenticate**, select the Google account, and complete the authentication process.

7. In Connection Details, select or enter the customer ID.

    If the customer ID you want isn’t available, enter it in Override Account ID.

8. To review your configuration, click **Test Connection**.

9. Click **Save**.

After the connector details are accepted, it’s listed under Other Connectors and ready to use.

## Next Step

- [Create a Google Ads Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-googleads-data-stream.md)
