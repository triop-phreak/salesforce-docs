---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11bfe9aa3511d52a2926f82c90b6fdad8d81685437820d122309dc1f54f358be
title: Configure LWC Omniscript and Flexcard Activation and Compilation (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_lwc_omniscript_and_flexcard_activation_and_compilation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_lwc_omniscript_and_flexcard_activation_and_compilation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 706a2560af6c50c242520b36b39c9b9156b5b6b5841970a869290140c03d704c
description: For the managed package runtime, if Google Chrome is your default browser and IDX Workbench logs you into your source and target orgs through it, you can skip this task. When you deploy Omniscripts, Integration Procedures, and Flexcards, they’re automatically activated in the target org. However, if you use a different browser, you must configure this automatic activation feature manually.
products:
  - Omnistudio
release: "264"
---
# Configure LWC Omniscript and Flexcard Activation and Compilation (Managed Package)

For the managed package runtime, if Google Chrome is your default browser and IDX Workbench logs you into your source and target orgs through it, you can skip this task. When you deploy Omniscripts, Integration Procedures, and Flexcards, they’re automatically activated in the target org. However, if you use a different browser, you must configure this automatic activation feature manually.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To configure automatic activation of deployed Omniscripts, Integration Procedures, and Flexcards for a non-Chrome browser:

1. Install Node.js on your computer.
2. Open a terminal window on your computer.
3. Install the Puppeteer module on your computer using this command:
    
    ```
    npm install puppeteer -g
    ```
    
    IDX Workbench uses the Puppeteer module to automatically activate Omniscripts, Integration Procedures, and Flexcards in the target org.