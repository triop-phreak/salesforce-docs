---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27032096a7a493d5a0dd830b33efa729bed63b49685c72cd06580cc42e21ddce
title: Flexcards Troubleshooting Considerations (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcards_troubleshooting_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_troubleshooting_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edc78c2186d8e58c845d64e875405aa788e233956a0ccc31480008e014095836
description: For the managed package runtime, when working within the Flexcard Designer, you may run into issues that require some troubleshooting to resolve. Before contacting support, consider these troubleshooting articles.
products:
  - Omnistudio
release: "264"
---
# Flexcards Troubleshooting Considerations (Managed Package)

For the managed package runtime, when working within the Flexcard Designer, you may run into issues that require some troubleshooting to resolve. Before contacting support, consider these troubleshooting articles.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- Grant access to your org domains to enable LWC features such as Preview. When spinning a new org or new installation, the Tooling API calls necessary for LWC may fail if the Remote Site Settings page in your org does not include the URLs required.
- When you click on a Flexcard in the Omnistudio Flexcards home tab, and see a record detail page instead of the Flexcard Designer, you must update the Lightning record page of the `Vlocity Card` object to `Vlocity Card Designer`.
- When you embed components, such as flyouts, Custom LWCs, and Child Cards, check that components are not called multiple times.

- **[Update the Flexcard Object's Default Lightning Record Page to Access the Flexcard Designer (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_update_the_flexcard_object_s_default_lightning_record_page_to_access_the_flexcard_designer.htm&release=264.0.0&type=5)**  
    For the managed package runtime, if you click on a Flexcard in the Omnistudio Flexcards home tab, and see a record detail page instead of the Flexcard Designer, update your org's default Lightning record page for the `Vlocity Card` object. Set the org's default Lightning record page to **Vlocity Card Designer**.
- **[Update Remote Site Settings to Preview Your Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_update_remote_site_settings_to_preview_your_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, grant access to your org domains to enable LWC features such as Preview. When spinning a new org or new installation, the Tooling API calls necessary for LWC may fail if the Remote Site Settings page in your org does not include the URLs required. The required URLs are your org's lightning.force.com URL and the vf.force.com URL of the Visualforce page that contains the Flexcard Designer.
- **[Fix Cyclic Redundancy When Embedding Flexcard Components (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_fix_cyclic_redundancy_when_embedding_flexcard_components.htm&release=264.0.0&type=5)**  
    For the managed package runtime, when you embed components, such as flyouts, Custom LWCs, and child Flexcards, check that components are not called multiple times. If you add components that call themselves or call other components embedded inside components, you may create cyclic redundancy causing events to continuously fire in your browser, exceeding your maximum call size stack.