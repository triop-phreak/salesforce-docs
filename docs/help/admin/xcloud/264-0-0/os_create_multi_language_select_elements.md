---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba4be87f97a220c1e5083daadf896e49106184e02b0f7ec7b7bf42299b1ab328
title: Create Multi-Language Select Elements (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_multi_language_select_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_multi_language_select_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ff158ef453208a024d79d84b1e091835a5a111246c4c20719630c0c97a61b10
description: For the managed package runtime, populate Select, Multi-select, and Radio elements for a multi-language Omniscript using custom configuration options.
products:
  - Omnistudio
release: "264"
---
# Create Multi-Language Select Elements (Managed Package)

For the managed package runtime, populate Select, Multi-select, and Radio elements for a multi-language Omniscript using custom configuration options.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

 
| Configuration Option | Description |
| --- | --- |
| Configure Options Manually | In Salesforce, define a set of custom labels and configure translations for them. In Omniscript Designer, use the custom labels to specify the options for the Select elements. |
| Use Apex | Create an Apex method that returns a set of options that are translated according to the language code in effect when the method is called. |
| Use a Translate Salesforce Picklist | In Salesforce, create a picklist and use Translation Workbench to define translations for it. In Omniscript Designer, define a Select element that is bound to the Salesforce picklist. |

- **[Configure Options Manually (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_options_manually.htm&release=264.0.0&type=5)**  
    For the managed package runtime, manually compose a multi-language Select element.
- **[Populate the Options Programmatically (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_options_programamatically_vlocity.htm&release=264.0.0&type=5)**  
    For the managed package runtime, use Apex to populate options for a Select element.
- **[Use a Translated SalesForce Picklist (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_use_a_translated_salesforce_picklist.htm&release=264.0.0&type=5)**  
    For the managed package runtime, populate Select elements using a translated Salesforce picklist.