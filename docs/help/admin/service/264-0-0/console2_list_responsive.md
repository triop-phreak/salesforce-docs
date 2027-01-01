---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b9f2133f1fa6aeff8d840ef20e3fb515fdcd974d78b79832f49d314a14e17ac
title: Optimize Salesforce Console List Views with Responsive Lists in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console2_list_responsive.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console2_list_responsive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34aef023e9c3ef3e4e3e9ba74a73ea4c1a07cfe0cbd5302b5746b3b548db4bab
description: Responsive lists resize dynamically and give your list views a modern look and feel. And optional row hovers let you preview a record without opening it.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Optimize Salesforce Console List Views with Responsive Lists in Salesforce Classic

Responsive lists resize dynamically and give your list views a modern look and feel. And optional row hovers let you preview a record without opening it.

1. From Setup, enter Apps in the Quick Find box, then select **Apps**.
2. Find the name of the console you want to modify, then click **Edit**.
3. Select **Enable Responsive Lists**.
4. Click **Save**.

The fields that appear in the hover overlay mirror the fields in the active list view. To customize which fields appear, edit the list view or create a custom list view. Keep in mind that the list view must be expanded wide enough for the Edit, Delete, and Create New View links to be visible.

Some more detail about list hovers:

- For cases, hovers appear when you mouse over the Subject field. For all other records, hovers appear when you over the Name field.
- If the Subject or Name field isn’t in the list view, the hover doesn’t appear.
- You always see the Description field on case hovers, even though it can’t be added to the list view.
- Responsive lists aren’t supported for IE version 10 or earlier.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/images/icon_tip.png)

Tip If you want to keep the updated look and feel of responsive lists, but turn off the hover feature, edit your console and deselect **Enable List View Hovers**.

![responsive list hover](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/console/images/console_2_list_responsive.png)

#### See Also

- [Console Configurable Features in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.console2_configuration.htm&release=264.0.0&type=5 "An administrator must enable and configure most console features to determine how console users view and work with data.")