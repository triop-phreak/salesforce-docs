---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10a3542a1f032565552140568eded7d7e5e509d38c35043e968514f19cfb9177
title: Upgrade to a Multi-Org Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_upgrade_to_multi-org.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_upgrade_to_multi-org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d71e6241b58835dd80d947487feecd6742ffbaa45be1b7519f64304d30c61ca
description: With Marketing Cloud Connect for Marketing Cloud Engagement, multi-org accounts offer flexibility, but upgrading impacts the underlying structure of your Enterprise 2.0 account. Before upgrading, review these considerations for compatibility. The upgrade requires a minimum of 2 hours.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Upgrade to a Multi-Org Account

With Marketing Cloud Connect for Marketing Cloud Engagement, multi-org accounts offer flexibility, but upgrading impacts the underlying structure of your Enterprise 2.0 account. Before upgrading, review these considerations for compatibility. The upgrade requires a minimum of 2 hours.

Before you begin, ensure that your account meets these requirements.

- Enterprise 2.0 Engagement account with multi-org is enabled.
- Marketing Cloud Connect managed package version 5.494 or later is installed.
- Your Engagement admin configures your custom profile.
- Multiple Sales or Service Cloud orgs exist.
- Licenses are available for Engagement API users and Salesforce system users.
- Multi-org doesn’t support custom fields in webcollect. If the form contains custom fields, we can’t collect the data supplied by the subscribers.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_important.png)

Important You can’t turn off multi-org after it’s turned on.

1. Log a support ticket in Salesforce Help for the upgrade.
2. Pause all Engagement email sends through the Sales or Service Cloud until the upgrade completes.
3. If you use Synchronized Data Sources, pause data synchronization across clouds until the upgrade completes.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_important.png)
    
    Important When using multi-org with Synchronized Data Sources, ensure that the tracking user is connected to less than five business units.
4. To improve performance, after you upgrade to multi-org in an existing account, reconnect previously connected business units.

#### See Also

- [Upgrade to Connected App](https://help.salesforce.com/s/articleView?id=mktg.mc_co_upgrade_to_connected_app_authentication.htm&release=264.0.0&type=5 "Upgrade your account to use Connected App Authentication, which is required for all Marketing Cloud Connect for Marketing Cloud Engagement accounts as of June 1, 2016.")
- [Profile Center Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mc_es_profile_center.htm&language=en_US)