---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8bef8631c5ced453b1efe1925963beb5f94ff6b1985cec610b905ed95ab7ad3
title: Understanding the Author of a Card Layout (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_understanding_the_author_of_a_card_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_understanding_the_author_of_a_card_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14ba4a5883f000ffaf9b9ad542c85da54d6df61b2f04f73f9090fe84a413e287
description: For the managed package runtime, the Author property in templates, layouts, and cards specify the user organization that created the record.
products:
  - Omnistudio
release: "264"
---
# Understanding the Author of a Card Layout (Managed Package)

For the managed package runtime, the **Author** property in templates, layouts, and cards specify the user organization that created the record.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Vlocity delivers prebuilt templates, layouts, and cards, which have an **Author** value of `Vlocity`. Although you can't alter these components, as an administrator, you can clone, rename, and version them. See [Cards Framework Versioning](https://help.salesforce.com/s/articleView?id=xcloud.os_cards_framework_versioning.htm&release=264.0.0&type=5 "For the managed package runtime, the Vlocity Cards Framework supports versioning for all components. The name, author, and version combination must be unique for each component of a given type (layout, card, or template) in an org.").

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlocity_author_of_card_layout.png)

You may, however, edit templates, layouts, and cards if your org name is its **Author**. A child object such as a card in a layout or zone inherits its author from its parent.

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/org_author_of_card_layout.png)

Consider Vlocity's requirements and best practices when updating an Author name.