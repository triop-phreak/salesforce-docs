---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 774a27e29cf6651d6abc636dc090b0a68c741d129830651707a3fe425ca7f228
title: Get to Know the Utility Bar
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/sforce-api-console-js-utility.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-js-utility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f38524ad83b7d1b2186876d991a81fb96c0a31f643a74bad28bdc616b059e60e
products:
  - Service Cloud
---

# Get to Know the Utility Bar

The utility bar is a specialized type of Lightning page that gives your users quick access to common productivity tools. Utility bars are supported in Lightning Experience for desktop only.

A utility is broadly defined as a single-column Lightning page. Salesforce provides you with several ready-to-use utilities, such as Recent Items, History, and Notes. You can also make your own, and customize the utility bar in Setup. From Setup, enter `App Manager` in the Quick Find box, then select **App Manager**. Either click **New Lightning App** to create an app, or click **Edit** next to an existing Lightning app to add a utility bar or edit the existing one. The utility bar API includes a set of methods for working with utilities and the utility bar.

To add a utility bar, add at least one utility item that isn’t a background utility item. To remove a utility bar, remove all non-background utility items from your app.

![A guided tour of the utility bar.](https://developer.salesforce.com/media/api-console/api_console_utility_bar.png)

1.  The utility bar. This utility bar includes four utilities: Chatter Feed, Quip, History, and Notes. Each utility has an icon and label.
2.  The selected utility. The selected utility opens in a panel.
3.  The panel header, showing the panel icon and label.

**See Also**  


-   [*Salesforce Help*: Add a Utility Bar to Lightning Apps](https://help.salesforce.com/articleView?id=apps_lightning_utilities.htm)
-   [Methods for the Utility Bar in Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/utilitybarapi/sforce-api-console-methods-lightning-utilitybarapi.md)
-   [Using Background Utility Items](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-js-lightning-background-utility-item.md)

