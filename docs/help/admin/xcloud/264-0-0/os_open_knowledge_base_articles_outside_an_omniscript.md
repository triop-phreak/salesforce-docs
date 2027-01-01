---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78ca810d6f93c64e0f2f19bc5925ddd305c5e924800a6a1cb8ffd3939d37f0c5
title: Open Knowledge Base Articles Outside an Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_open_knowledge_base_articles_outside_an_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_open_knowledge_base_articles_outside_an_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8445f046a52e2e8f83d9658d09c213d0bd4260256474d11a4729f6638d6eae98
description: For the managed package runtime, beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, launch Knowledge base articles outside of an Omniscript using the Vlocity Omniscript Knowledge Base component in a Community or Lightning page.
products:
  - Omnistudio
release: "264"
---
# Open Knowledge Base Articles Outside an Omniscript (Managed Package)

For the managed package runtime, beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, launch Knowledge base articles outside of an Omniscript using the Vlocity Omniscript Knowledge Base component in a Community or Lightning page.

Before you begin:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Configure the fields that query the Knowledge base.
2. (Optional) Define Knowledge base queries at the step level.

The Vlocity Omniscript Knowledge Base component renders Knowledge base articles side by side with an Omniscript or as a standalone component. When opening Knowledge Base articles from an Omniscript, Omniscript passes specific information into the component to search the Knowledge base and render articles.

1. In your Omniscript's Setup panel, expand Knowledge options, and select **Enable Knowledge**.
2. Select **Lightning Knowledge**, and configure the remaining fields.
3. Confirm **Display Outside Omniscript** is enabled.
4. If needed, configure Knowledge Options on the Step level.
5. Deploy the Omniscript by clicking **Activate Version**.
6. Open the Lightning App Builder and create a page with a layout containing at least two regions. See [Lightning App Builder](https://help.salesforce.com/articleView?id=lightning_app_builder_overview.htm&amp;type=5&language=en_US).
7. From the Lightning page, drag the deployed LWC Omniscript component into the page.
8. From the Components section, drag the Vlocity Omniscript Knowledge Base component to where you want it displayed.
9. In the omniscriptKey field, enter the name of the LWC Omniscript component using the syntax type\_SubType\_Language.
10. If needed, in the layout field, enter newport to render the Knowledge base article with the Newport Design System styling.
11. Save the Lightning page and test the Omniscript on the Lightning page to preview the behavior.