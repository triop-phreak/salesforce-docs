---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91e64ef166d0ce6f2069e8e9bbc4bc74cb0b100f42923a3067b5f1efb2612cf4
title: LifeSciConfigRecordTranslation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/metadata-types/meta-lifesciconfigrecordtranslation.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/meta-lifesciconfigrecordtranslation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e79cb98edbbfe1ebc2f8433971efc70767069cd5e57cb83f492b1398a3557ba9
products:
  - Life Sciences
---

# LifeSciConfigRecordTranslation

Represents the translated label for a Life Sciences configuration record.


{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}


## Parent Type

LifeSciConfigRecordTranslation is a child of the

[Translations](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_translations.htm)

metadata type. Include one or more translations in the `lifeSciConfigRecords` field of a translation component. For the record that this translation applies to, see

[LifeSciConfigRecord](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/meta-lifesciconfigrecord.md).

## File Suffix and Directory Location

LifeSciConfigRecordTranslation values are stored in the `lifeSciConfigRecords` field of a translation component. Translation components have the suffix `.translation` and are stored in the `translations` folder. The file name is the language code, such as `fr.translation`.

## Version

LifeSciConfigRecordTranslation is available in API version 68.0 and later.

## Fields

### label

- **Field Type**: string
- **Description**: Required. The translated label for the configuration record.

### name

- **Field Type**: string
- **Description**: Required. The name of the LifeSciConfigRecord to translate.

## Declarative Metadata Sample Definition

The following is an example of a LifeSciConfigRecordTranslation in a translation component.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Translations xmlns="http://soap.sforce.com/2006/04/metadata">
    <lifeSciConfigRecords>
        <label>Paramètres de l'application</label>
        <name>ApplicationSettings_OrgLevel</name>
    </lifeSciConfigRecords>
</Translations>

```

The following is an example `package.xml` that references the previous definition.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>Translations</name>
    </types>
    <version>68.0</version>
</Package>

```
