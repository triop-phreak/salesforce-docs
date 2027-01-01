---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2762ae013bc5614963f1b97386c9f03ee8d27da911e08a71b6fc85c52723466
title: Launching Omniscript from a Community or Lightning Record Page (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_launching_omniscript_from_a_community_or_lightning_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_launching_omniscript_from_a_community_or_lightning_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49171a748acf25a5276cdabc924305bfb64eb30f7078a0783cb39fc6d536614a
description: For the managed package runtime, the Vlocity LWC Omniscript Wrapper component hosts a single Omniscript that is invoked directly from a Community or Lightning Record Page. By default, the record Id that exists on a Lightning Record page passes as a parameter into the Omniscript as a context Id.
products:
  - Omnistudio
release: "264"
---
# Launching Omniscript from a Community or Lightning Record Page (Managed Package)

For the managed package runtime, the **Vlocity LWC Omniscript Wrapper** component hosts a single Omniscript that is invoked directly from a Community or Lightning Record Page. By default, the record Id that exists on a Lightning Record page passes as a parameter into the Omniscript as a context Id.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

When invoking an Omniscript from the Vlocity Cards lightning component in a Community, use the OS Player lightning component to host Omniscripts.

When on a Lightning Record Page, the record Id for the object on the page is automatically passed into the **Record Id** field when it contains the `{!recordId}` parameter.

To configure the Vlocity LWC Omniscript Wrapper component:

1. From the **Lightning App Builder** or **Community Builder**, drag the **Vlocity LWC Omniscript Wrapper** component into your page.
2. In the **LWC Omniscript Name** field, specify the Omniscript in the format namespace:typeSubtypeLanguage, for example vlocity\_cmt:accountUpdateEnglish.
3. Select a **Layout**, either **lightning** or **newport**.
4. To send input parameters to the Omniscript, enter name-value pairs in URL query parameter format in the **Omniscript Prefill** field.
5. To specify a stand-alone Omniscript, check **Stand Alone Mode**.
6. Save and activate the page.