---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ce222270ed9e4ffc66f5523cd59ea269451758e8dfbf9e1412eb940a500e765
title: Set Up a Meta Ads Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/facebookads/c360-a-set-up-facebookads-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-facebookads-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52068204a397430fa81fa65072aefc724b8a14331917e399da5e3aebcc130ec8
products:
  - Data 360
---
# Set Up a Meta Ads Connection

Create a Meta Ads connection to use as a data source in Salesforce Data Cloud.

1.  In Data Cloud, from Setup, click **Data Cloud Setup**.

2.  From Setup, in the Quick Find box, enter `Other Connectors`, and then select **Other Connectors**.

3.  Click **New**, and then select **Meta Ads**.

4.  In Authentication Details, select **Auth Provider** for the named credential.

5.  In the next dropdown list, select **Meta Ads Data Cloud**.

6.  Click **Authenticate**, select the Meta account, and complete the authentication process.

7.  In Connection Details, select or enter the Account ID.

    If the Account ID you want isn’t available, enter it in Override Account ID.

8.  To review your configuration, click **Test Connection**.

9.  Save your changes.

After the connector details are accepted, it’s listed under Other Connectors and ready to use.

## Next Step

- [Create a Meta Ads Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-facebookads-data-stream.md)
