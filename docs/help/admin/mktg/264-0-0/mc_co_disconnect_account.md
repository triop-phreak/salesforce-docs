---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a914f55cf190d737abad6ab7b2ec4fa4736606692fd4bc30df892cea24b6893
title: Disconnect Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_disconnect_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_disconnect_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10b76081926cba5492b5fbef8ca0bc8f47e0b74e160de6cd0f260ecfcc9380ca
description: The ability to disconnect a Marketing Cloud Engagement account from a Sales or Service Cloud account is only available for Enterprise 2.0, Core, and Lock & Publish accounts. Install managed package version 5.493 or later. The account must use connected app authentication. The Engagement admin can disconnect the accounts by editing the Salesforce Integration in the Email Studio admin. Disconnecting takes from 5 minutes to several hours depending on the number of synchronized data extensions. The Sales or Service Cloud admin then uninstalls the package.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Disconnect Account

The ability to disconnect a Marketing Cloud Engagement account from a Sales or Service Cloud account is only available for Enterprise 2.0, Core, and Lock & Publish accounts. Install managed package version 5.493 or later. The account must use connected app authentication. The Engagement admin can disconnect the accounts by editing the Salesforce Integration in the Email Studio admin. Disconnecting takes from 5 minutes to several hours depending on the number of synchronized data extensions. The Sales or Service Cloud admin then uninstalls the package.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note There’s a known issue with Google Chrome. If you cancel after clicking Disconnect Account and try disconnecting again, the process fails.

Disconnecting does the following:

- Removes the connection between your Engagement account and the Sales or Service Cloud org.
- Removes the Salesforce system user’s credentials and resets the connection at the account level.
- Removes user mappings in the disconnected business unit and synchronized data extensions.
- Cancels tracking subscriptions. Any tracking for previous sends isn’t pushed to the previous Sales or Service Cloud org. Tracking isn’t affected in Engagement.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_important.png)

Important Background processes and activities, such as active triggered sends, continue functioning until you inactivate them.

If needed for a new connection, remap all disconnected business units, orgs, and users, and reconfigure synchronized data extensions.

If a new connection is made, tracking for previous sends isn’t pushed to the new org.

#### See Also

- [Uninstall a Managed Package](https://help.salesforce.com/s/articleView?id=xcloud.distribution_uninstalling_packages.htm&language=en_US)