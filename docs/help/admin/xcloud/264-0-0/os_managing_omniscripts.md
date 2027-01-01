---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08007d5177c92206fdeb0b169d68b8fd8f214e781b295dbeaa8edb61b7cf6939
title: Managing Omniscripts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_managing_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_managing_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cd950320d9b19fa556658f1b970bccc4fbd00ac0aea0732dee306f5883ffa04
description: For the managed package runtime, the following topics tell you how to manage your Omniscripts.
products:
  - Omnistudio
release: "264"
---
# Managing Omniscripts (Managed Package)

For the managed package runtime, the following topics tell you how to manage your Omniscripts.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- **[Importing Omniscripts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_importing_omniscripts.htm&release=264.0.0&type=5)**  
    For the managed package runtime, starting with Spring 2016, Omniscripts can be imported using the Data Pack feature. This allows you to move Omniscripts from one environment to another.
- **[Exporting Omniscripts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_exporting_omniscripts.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Omniscripts can be exported using the new Data Pack feature. This allows you to move Omniscripts from one environment to another.
- **[Version Omniscripts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_version_omniscripts.htm&release=264.0.0&type=5)**  
    For the managed package runtime, create multiple versions of an Omniscript to develop and test scripts in preview mode before activating scripts for production deployment. We don’t recommend making changes to a production Omniscript. Any time you plan to alter a production script, create a new, inactive version and make all updates in the latest version before activating.
- **[Save and Resume an Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_save_and_resume_an_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to save and resume Omniscripts by using Omniscript's Save Options property. Users can bookmark links, launch a saved instance from an object page, or email the link. Configure custom URLs to resume saved Omniscript instances in different domains. For example, a customer can initiate an Omniscript inside of a Community, and then a customer service representative can resume the Omniscript inside of the Service Console.
- **[Emailing an Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_emailing_an_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to email a link to an Omniscript to a Contact, Lead, or User, you create an Integration Procedure that uses a remote action to send the email and call the Integration Procedure from an Omniscript or from Apex code.