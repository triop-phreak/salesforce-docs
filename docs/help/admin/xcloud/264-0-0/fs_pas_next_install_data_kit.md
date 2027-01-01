---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd8572e8e6162df27c7494cd21b0ff208ab53be05a69822f832510635ed85533
title: Install and Deploy the Service Cloud Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/fs_pas_next_install_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_install_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddb1b6448bdf393f42987bf78df86b2f4f1f7bf4ef00f624251f250b1eb8e255
description: The Service data kit includes the Service data bundle and provides the necessary data streams and data mappings for Proactive Asset Service.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Install and Deploy the Service Cloud Data Kit

The Service data kit includes the Service data bundle and provides the necessary data streams and data mappings for Proactive Asset Service.

## Install the Service Data Kit

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-connected_assets-264-0-0-production-enus/cce7f858-3c95-414b-b30a-1a2b1cce011f/images/icon_important.png)

Important If you already have the Service data kit installed, reinstall it to ensure that it’s up to date. Upgrading the data kit is necessary to access the latest enhancements to Proactive Asset Service.

- Click the Setup gear icon and then select **Data Cloud Setup**.
- Under Configuration, select **Salesforce**.
- Find the Service Cloud bundle, and click the menu button on the right. Select **Install**.
- In the Package Install flow, follow the standard process for installing a package.
- To upgrade the Service data kit, navigate to the Service Cloud bundle, click the menu button on the right, and select Upgrade.

To view the data kit details, go to Data Cloud Setup. Under Tools, select **Data Kits** and then click **ServiceDK**.

The data kit creates three bundles to deploy data streams.

- Service data bundle, which deploys over 20 data streams
- Field Service Related data bundle, which deploys over 4 data streams
- Field Service Core data bundle, which deploys over 10 data streams