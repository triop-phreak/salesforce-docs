---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74ee4c122ab8f67c729f74710672f7a3765822a95071ea02d7be9a06981e1523
title: Upload an Outbound Change Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/changesets_outbound_init_deploy.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.changesets_outbound_init_deploy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cebed0f4637d349b8def968221b146acdb32ec835762885f1a30021eba6a7fa
description: When you've assembled the components in a change set, you can upload it to another Salesforce org. After you upload a change set, you can't edit it or recall it.
products:
  - Salesforce Platform
release: "264"
---
# Upload an Outbound Change Set

When you've assembled the components in a change set, you can upload it to another Salesforce org. After you upload a change set, you can't edit it or recall it.

1. From Setup, enter Outbound Change Sets in the Quick Find box, then select **Outbound Change Sets**.
2. Click **Upload** next to the change set you want to upload. To review the change set before uploading it, click the name of the change set to view its detail page. When ready, click **Upload**.
    
    If the change set doesn’t contain any components, the Upload link isn’t available.
3. Select the org you want to send the change set to.
4. Click **Upload**.

Outbound change sets expire six months after upload. Change sets are permanently deleted when they expire.

#### See Also

- [Upload Change Sets During Staggered Salesforce Service Upgrades](https://help.salesforce.com/s/articleView?id=platform.changesets_outbound_server_upgrade.htm&release=264.0.0&type=5 "During Salesforce service upgrades, production and sandbox environments don't always run the same version of the platform because the upgrades are staggered. Some components may have new functionality that prevents you from deploying that type of component. You can deploy such components after the production org runs the same version as sandbox.")
- [Create an Outbound Change Set](https://help.salesforce.com/s/articleView?id=platform.t_changesets_outbound.htm&release=264.0.0&type=5 "An outbound change set is a change you send from the Salesforce org you are logged into to another org.")