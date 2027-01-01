---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22ad004301380e72f4130aedbc25494bb8244e24f037b7cb59dfc9790b00e6d2
title: Manage User Access to Dataloader from MuleSoft
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dataloader/dataloader-help/guides/manage-user-access.md
canonical_url: https://developer.salesforce.com/docs/platform/dataloader/guide/manage-user-access.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0aa946e5972e7ad0014bba33a4dad920331dc5837e91ce37595ecd124cd08495
products:
  - MuleSoft
---
# Manage User Access to Dataloader from MuleSoft

Dataloader from MuleSoft authenticates each user individually through Salesforce OAuth. Salesforce's Connected App settings control access to the app. To restrict which users can open the app, configure the Connected App's permitted user settings in Salesforce.

**note:** As of Spring '26, Salesforce restricts Connected App creation. Salesforce recommends using [External Client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm) instead. You can continue to use the existing Dataloader.io v2 Connected App during and after Spring '26.

For detailed information about Salesforce permissions, contact Salesforce Support. To configure access, use these steps.

1. Log in to Dataloader from MuleSoft from [dataloader.io](https://dataloader.io).

2. In Salesforce, open **Setup**. Under **Connected Apps OAuth Usage**, find **Dataloader.io v2** and install the Connected App.

3. In the Connected App's managed policies, set **Permitted Users** to **Admin approved users are pre-authorized** then save.

4. Add the approved profiles or permission sets in the section that appears.

Users without the approved profiles or permission sets can’t access Dataloader from MuleSoft. For more information, see [Install a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_how_to_install.htm&type=5) (Salesforce Help).

## See Also

- [Managing Salesforce Connections](https://developer.salesforce.com/docs/platform/dataloader/guide/manage-salesforce-connections.md)
