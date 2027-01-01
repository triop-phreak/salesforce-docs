---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 306eb764cb51bdeb607a53817bcf12ea1c3a90981396e7cba8c0f5e5cbf74538
title: Vlocity Layouts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_vlocity_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 334578b0bcf24243f798fdde8f8715c351017fe818a991020350a24347e28aa4
description: For the managed package runtime, Vlocity layouts consist of rectangular canvases that act as containers for cards. Cards display information and clickable actions to support efficient navigation through complex CRM interactions.
products:
  - Omnistudio
release: "264"
---
# Vlocity Layouts (Managed Package)

For the managed package runtime, Vlocity layouts consist of rectangular canvases that act as containers for cards. Cards display information and clickable actions to support efficient navigation through complex CRM interactions.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For example, in a Salesforce Console for an insurance call center, you could use a layout to display all of a customer's Account insurance policies. Each card represents an individual policy. A card representing a Variable Annuity Policy could have information related to and an action for, for example, a loan request.

In addition to cards, you can add flyouts, that is, child objects that offer supplemental information inherited from a parent card or layout. The flyout shares the context of its parent, including variable names and data.

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/screenshot___cards_layout_w_flyout.png)

Other examples of card layouts that contain sets of cards that appear in a given context are:

- A call center agent opens an account record and a card layout appears containing cards with account information all its associated assets.
- An insurance agent views a card layout for an account including every policy the account holds.
- A case manager views a card layout displaying every benefit case that a case worker manages.

You can quickly change a page's content regions by switching to a different layout. For example, if your current layout is has one full-width column, you can quickly change it to another layout, such as a 3-column, 1:1:2 ratio layout.

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/changecontentlayout.png)