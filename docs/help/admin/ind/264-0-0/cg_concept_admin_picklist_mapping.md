---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ff42b0efe3cddf000da06123138c7347ba28585d78b3523de97bf4c916a78cf
title: Picklist Mappings Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_picklist_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_picklist_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc59c940070e9af6fe5c8f0db569ca0a8c228f7fb82945c1555c29e71c872bf1
description: Define a picklist mapping within a business area that has mobile device users. Map all picklists available on mobile devices to Mobile App Domain so that field reps can view the picklists on their mobile device. You can also set up multiple languages for the picklist values to appear in. The mobile framework loads translations for the picklist values from the PicklistRepository__c object.
products:
  - Consumer Goods
release: "264"
---
# Picklist Mappings Configuration

Define a picklist mapping within a business area that has mobile device users. Map all picklists available on mobile devices to Mobile App Domain so that field reps can view the picklists on their mobile device. You can also set up multiple languages for the picklist values to appear in. The mobile framework loads translations for the picklist values from the PicklistRepository\_\_c object.

If the picklist inputs are too long, incorrect, or incomplete, you can experience errors in the CG Cloud offline mobile app. To avoid such errors, perform these actions.

- Import the Mobile\_Picklist\_Mapping\_Conf.csv file.
- Run the `PicklistAttributesCleanupBatch` and `PicklistAttributesMappingBatch` jobs.

The following topics walk you through configuring and verifying picklist mappings for each supported language.

- **[Supported Languages for the Consumer Goods Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_supported_languages.htm&release=264.0.0&type=5)**  
    Customize the language picklist for the sales organization object and add the languages that the picklist values can be translated in.
- **[Customize the Sales Org Language Picklists](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_customize_languages_salesorg_picklist.htm&release=264.0.0&type=5)**  
    To select languages in Sales Org, add them to the Sales Org picklist. Customize the picklist if the languages don't align with the Salesforce supported languages.
- **[Add Languages to the Sales Org](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_secondlanguage.htm&release=264.0.0&type=5)**  
    Configure up to four languages in Sales Org. Picklist values are translated in the languages that you define in Sales Org.
- **[Assign Different Languages for Picklists on Mobile Devices](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_language_picklist.htm&release=264.0.0&type=5)**  
    Picklist values that mobile devices show for languages depend on the language preferences that you defined in the user profile.
- **[Verify the Language Mappings for Picklist Values](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_verify_language.htm&release=264.0.0&type=5)**  
    See the complete list of picklist values that are available on mobile devices and the languages to which they’re mapped.