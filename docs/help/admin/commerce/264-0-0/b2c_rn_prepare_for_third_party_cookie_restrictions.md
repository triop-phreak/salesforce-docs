---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c109d2bf88f10584c5b2ceb1f2e7d25c68983f1a5050838e530868c9c3c5ffc9
title: Prepare for Third-Party Cookie Restrictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_prepare_for_third_party_cookie_restrictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_prepare_for_third_party_cookie_restrictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 814e443a5b7d1474566a62e40a93d6906ef7c899c4bcfa2eaa6fffa41c13df5f
description: To prepare for third-party cookie restrictions introduced by Google in 2024, Salesforce B2C Commerce is introducing a new feature toggle that enables partitioned cookies. The partitioned cookie toggle is available in Business Manager with the default value set to disabled.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Prepare for Third-Party Cookie Restrictions

To prepare for third-party cookie restrictions introduced by Google in 2024, Salesforce B2C Commerce is introducing a new feature toggle that enables partitioned cookies. The partitioned cookie toggle is available in Business Manager with the default value set to disabled.

**Why:** Beginning in early 2024, Google Chrome is phasing out support for third-party cookies. With this change, Chrome disables third-party cookies that originate from a separate hostname and aren’t partitioned. The loss of support for third-party cookies can affect B2C Commerce capabilities such as the Storefront Toolkit and some Page Designer preview functionality.

**How:** You can enable the partitioned cookie toggle in Business Manager. Select **Administration** | **Global Preferences** | **Feature Swithces**. When the Partitioned Cookies toggle is enabled, a partitioned attribute is added to cookies created from the B2C Commerce servers. The attribute is added to cookies created through controllers, pipelines, or platform code. Google continues to accept cookies created from B2C Commerce servers and assigned the partitioned attribute.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Enabling the partitioned cookies toggle can result in some issues within SFRA or PWA-kit as well as custom code. Before you enable the partitioned cookies toggle on a production instance, Salesforce recommends that you test your storefronts on staging or development instances. If the Storefront Toolkit or Page Designer preview stops working and enabling the feature on Chrome isn’t an option, we recommend you use a different browser such as Firefox as a workaround.