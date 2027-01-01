---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f00b327941410966b31f59c0199221708f4328d631c39c2316b59c173b7a39ed
title: Cards URL Syntax (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_cards_url_syntax.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_cards_url_syntax.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6604eef70ed470d71ae1ba54a865efde726c23a94d7e6184bdebb7ff1b78f2bf
description: "For the managed package runtime, the Vlocity Cards framework uses a generic Visualforce page to show layouts. This page requires at least one parameter pair to load a specific layout. For example:"
products:
  - Omnistudio
release: "264"
---
# Cards URL Syntax (Managed Package)

For the managed package runtime, the Vlocity Cards framework uses a generic Visualforce page to show layouts. This page requires at least one parameter pair to load a specific layout. For example:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

`/apex/consolecards?layout=MyLayout&layoutId=3141592653589793`

- `layout`—Represents the name of an active layout.
- `layoutId`—for testing purposes, the layout ID is passed so you can view the layout regardless of its version or status.

By default, `layout` and `layoutId` get passed as URL parameters. For example:

`/apex/ConsoleCards?layout=Test&layoutId=0011500001ChJqa`.

You can add more parameters to the URL as necessary.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important

If either `layout` or `layoutId` are not set, the framework loads the default Grid layout. Consequently, any other parameters passed to the page get stored in the `{{params}}` context variable to use on that page.