---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3465c24ef5164c0c1024d5a9969baa557710777c10477f6fa657e1f1698c714a
title: Enable or Disable the Demo Flag (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_enable_or_disable_the_demo_flag_71749.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_enable_or_disable_the_demo_flag_71749.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2125018f11e93ee024550e65cd30da2c18001e91200983db7459f82afd6e37d
description: In Multiplay Subscription Management the Demo_Flag custom metadata record is used to let you run certain workflows in demo mode. When you enable the demo flag, you can run the cash and voucher top-up workflows without connecting to a Matrixx instance. In this scenario, balances are displayed based on static, demo data.
products:
  - Communications
release: "264"
---
# Enable or Disable the Demo Flag (Managed Package)

In Multiplay Subscription Management the Demo\_Flag custom metadata record is used to let you run certain workflows in demo mode. When you enable the demo flag, you can run the cash and voucher top-up workflows without connecting to a Matrixx instance. In this scenario, balances are displayed based on static, demo data.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

To enable or disable the demo flag:

1. To go to the Setup Home page, click the gear icon labeled **Setup** and then click **Setup**.
2. In **Quick Find**, enter Custom metadata and then click **Custom Metadata Types**.
3. Go to **VPL Metadata Config** and then click **Manage Records**.
4. Go to **Demo\_Flag** and then click **Edit**.
5. In **VPL Config Value**, either enter true to enable the demo flag or enter **false** to disable it.
6. Click **Save**.