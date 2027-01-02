---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2aea0a7d2e26702519a2bbe5655d16d98a066f817d0cd09ba5b49a39c436ccb2
title: Managing Salesforce Connections
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dataloader/dataloader-help/guides/manage-salesforce-connections.md
canonical_url: https://developer.salesforce.com/docs/platform/dataloader/guide/manage-salesforce-connections.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 424123c3719b95bbbdf4187e18dfec746319e30660392b2f940f0c869480d500
products:
  - MuleSoft
---
# Managing Salesforce Connections

Your Salesforce connection tells Dataloader from MuleSoft which org and credentials to use for a task.

With the included or **Professional** editions, you can configure one Salesforce connection per account. With **[Dataloader.io Enterprise](https://dataloader.io/pricing)**, you can manage up to **10** Salesforce connections in one account.

## Salesforce Connection Types

There are two connection types:

- Primary: The default connection tied to your Salesforce login.
- Secondary: Additional connections that **Enterprise** users can add and edit.

Connections are unique to each user, organization, and environment.

**note:** Adding a secondary connection with another user's Salesforce credentials doesn’t upgrade that user's Dataloader.io plan. For example, if Enterprise User A adds a connection for User B, User B's account doesn’t automatically become Enterprise.

## Add a Salesforce Connection

1. In the header, open the user menu, then click **Settings**.

2. Select the **Connections** tab.

3. To add a new connection, click **NEW CONNECTION**, then choose **Salesforce**.

4. Choose the environment and click **Login with Salesforce**.

## Use a Secondary Connection

1. Create or edit a task.

2. Select the Salesforce connection for the task.

## Next Step

Continue with [Importing Data into Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/import-data.md), [Export Data from Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/export-data.md), or [Delete Data in Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/delete-data.md).

## See Also

- [Manage Connections](https://developer.salesforce.com/docs/platform/dataloader/guide/manage-connections.md)
- [User Menu and Settings](https://developer.salesforce.com/docs/platform/dataloader/guide/user-menu-settings.md)
- [Get Started with Dataloader from MuleSoft](https://developer.salesforce.com/docs/platform/dataloader/guide/get-started.md)
