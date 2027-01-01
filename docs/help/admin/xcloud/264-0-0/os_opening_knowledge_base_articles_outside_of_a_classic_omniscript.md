---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2da99a5e9fa9ac7191312be19e2d6839e02304dc1cf796e2fa8e5576012a5895
title: Opening Knowledge Base Articles Outside of a Classic Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_opening_knowledge_base_articles_outside_of_a_classic_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_opening_knowledge_base_articles_outside_of_a_classic_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47e49eb749c40e277cefb7ea6cb0e54a93d3ba21571a717cfea2d3b4ab88734a
description: For the managed package runtime, beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, launch Knowledge articles outside of an Omniscript using the Vlocity Omniscript Knowledge Base component in a Community or Lightning page.
products:
  - Omnistudio
release: "264"
---
# Opening Knowledge Base Articles Outside of a Classic Omniscript (Managed Package)

For the managed package runtime, beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, launch Knowledge articles outside of an Omniscript using the Vlocity Omniscript Knowledge Base component in a Community or Lightning page.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The Vlocity Omniscript Knowledge Base component renders Knowledge base articles side-by-side with an Omniscript or as a standalone component. When opening Knowledge Base articles from an Omniscript, Omniscript passes specific information into the **Omniscript Knowledge Base** component to search the Knowledge base and render articles.

- Configure the fields in that query the Knowledge base
- (Optional) Define Knowledge base queries at the step level

1. In an Omniscript's Script Configuration, expand Knowledge options and select **Enable Knowledge**.
2. Select **Lightning Knowledge** and configure the remaining fields.
3. In the Persistent Cart's vlcKnowledge tab, ensure **Display Outside Omniscript** is selected.
4. (Optional) Configure Knowledge Options on the Step level.
5. Deploy the Omniscript by clicking **Activate**.
6. Open the Lightning App Builder and create a page with a layout containing at least two regions.
7. From the Lightning page, drag the deployed LWC Omniscript component into the page.
8. From the Lightning Components section, drag the Vlocity Omniscript Knowledge Base component.
9. In the omniscriptKey field, enter the name of the LWC Omniscript component using the syntax type\_SubType\_Language.
10. (Optional) In the layout field, enter newport to render the Knowledge base article with Newport styling.
11. Save the Lightning page and test the Omniscript on the Lightning page to preview the behavior.