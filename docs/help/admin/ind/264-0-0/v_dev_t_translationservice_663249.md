---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3d65b7a74a133ad402dbdd0824bcbcb2fd49896f6a838b71d3e8bdbd3c4910c
title: TranslationService
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_translationservice_663249.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_translationservice_663249.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 477cf62a5d5a5c389da70b4e4a9b8c71b361293c99d9b48d282681530fb19f98
description: Returns string translations and translations for specified Salesforce object fields. To create string translations, go to the Vlocity Product ConsoleCreate Products in the Product Console. To define translations for object fields, go to the Vlocity CMT Administration tab.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# TranslationService

Returns string translations and translations for specified Salesforce object fields. To create string translations, go to the Vlocity Product ConsoleCreate Products in the Product Console. To define translations for object fields, go to the Vlocity CMT Administration tab.

If no translation strings exist for the specified locale, the base language names of the fields are returned.

**Method Names**

getSobjectFieldsTranslatedStrings

Returns field translations for a specified list of Salesforce objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Fields in objects that are the detail part of a master-detail relationship cannot be translated.

Arguments:

- sobjectList(List<sObject>): List of sObjects for which translations are requested.
- localeCode(String): Valid [Salesforce locale code](https://help.salesforce.com/s/articleView?id=sf.admin_supported_locales.htm&type=5&language=en_US).

getTranslatedStrings

Return a map containing translations for a specified list of strings.

Arguments:

- stringSet(Set<String>): Set of strings for which translations are requested.
- localeCode(String): Valid [Salesforce locale code](https://help.salesforce.com/s/articleView?id=sf.admin_supported_locales.htm&type=5&language=en_US).

isMultiLanguageCatalogSupportEnabled

Returns Boolean: true if multi-language support is enabled, or false if not enabled.

**Sample Code**

Retrieve product names, descriptions, and product codes and translate them into Finnish.

```
List<SObject> prodList = [Select Name, ProductCode, Description From Product2];
System.debug(json.serializePretty(prodList));
List<SObject> transProdList = TranslationService.getSobjectFieldsTranslatedStrings(prodList, 'fi');
System.debug(json.serializePretty(transProdList));
```

Retrieve pricing element fields and translate them into Finnish.

```
List<SObject> pelist = [Select Id, Amount__c, DisplayText__c, PriceListId__c, PriceListId__r.Description__c, PriceListId__r.Name, Name from PricingElement__c];
System.debug(json.serializePretty(pelist));
List<SObject> transPEList = TranslationService.getSobjectFieldsTranslatedStrings(pelist, 'fi');
System.debug(json.serializePretty(transPEList));
```