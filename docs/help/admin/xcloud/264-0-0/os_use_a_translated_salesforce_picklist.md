---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 744a8d9155540c178d806fbd5977e5d3e246a750fe404284aa5deb7292d0c0c2
title: Use a Translated SalesForce Picklist (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_use_a_translated_salesforce_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_use_a_translated_salesforce_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e957eba1fa74c2351a569b70e6967c6dd2cfcf2bdf604403b00bb4a463235fb
description: For the managed package runtime, populate Select elements using a translated Salesforce picklist.
products:
  - Omnistudio
release: "264"
---
# Use a Translated SalesForce Picklist (Managed Package)

For the managed package runtime, populate Select elements using a translated Salesforce picklist.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In the Omniscript Designer, add a Select element and set these properties:
    
    - **Options Source**: sObject
    - **Source**: <sObjectName>.<fieldName>
    
    For example, if you define a custom object named Multi\_Language\_Picklist and define a picklist field named Animal\_Type, the syntax is `Multi_Language_Picklist__c.Animal_Type__c`.
2. In Setup, under Administration Setup, choose **Translation Workbench**.
3. On the **Translate** screen, choose the target language.
4. From the **Setup Component** list, choose **Picklist Value**.
5. From the **Object** list, choose the object where the picklist field is defined. The picklist and its values are displayed as a tree.
6. For each option. specify the translated value, then save your changes.