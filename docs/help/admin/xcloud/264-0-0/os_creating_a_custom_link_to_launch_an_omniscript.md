---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa20363d71c59d986bda15ac2d44c2d6c0001132264410a52c6bbcfc03837476
title: Creating a Custom Link to Launch an Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_creating_a_custom_link_to_launch_an_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_creating_a_custom_link_to_launch_an_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b76817f4dc440118f970091e0ebf9ad6ef7adaf5fbfe3515f625518b8c210654
description: For the managed package runtime, you can launch an Omniscript from any HTML page.
products:
  - Omnistudio
release: "264"
---
# Creating a Custom Link to Launch an Omniscript (Managed Package)

For the managed package runtime, you can launch an Omniscript from any HTML page.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To determine the Omniscript URL, see the URL examples in [How to Launch (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_how_to_launch.htm&release=264.0.0&type=5 "For the managed package runtime, make an active Omniscript available for launch in one of four ways: as a standalone Lightning web component in a Lightning page, as an embedded link in another LWC, as a URL, or using an Aura wrapper.").

For example, this HTML code launches the AccountCases/Update/English Omniscript when the user clicks the **Update Account Cases** link on the HTML page.

```
<a href="https://my_org.force.com/lightning/cmp/my_org__vlocityLWCOmniWrapper​?c__target=my_org:accountCasesUpdateEnglish&c__layout=lightning">Update Account Cases</a>
```