---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 197f59cb775af24aae652ff422ea6d14d4ef1119e75f6c5f2b7fddaafa991691
title: LifeSciConfigCategoryTranslation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/metadata-types/meta-lifesciconfigcategorytranslation.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/meta-lifesciconfigcategorytranslation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ef900431fb6ca935aa99f3fc589c3f97824b8383cb083a155a3c2e369235338
products:
  - Life Sciences
---

# LifeSciConfigCategoryTranslation

Represents the translated label for a Life Sciences configuration category.


{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}


## Parent Type

LifeSciConfigCategoryTranslation is a child of the

[Translations](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_translations.htm)

metadata type. Include one or more translations in the `lifeSciConfigCategories` field of a translation component. For the category that this translation applies to, see

[LifeSciConfigCategory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/meta-lifesciconfigcategory.md).

## File Suffix and Directory Location

LifeSciConfigCategoryTranslation values are stored in the `lifeSciConfigCategories` field of a translation component. Translation components have the suffix `.translation` and are stored in the `translations` folder. The file name is the language code, such as `fr.translation`.

## Version

LifeSciConfigCategoryTranslation is available in API version 68.0 and later.

## Fields

### label

- **Field Type**: string
- **Description**: Required. The translated label for the configuration category.

### name

- **Field Type**: string
- **Description**: Required. The name of the LifeSciConfigCategory to translate.

## Declarative Metadata Sample Definition

The following is an example of a LifeSciConfigCategoryTranslation in a translation component.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Translations xmlns="http://soap.sforce.com/2006/04/metadata">
    <lifeSciConfigCategories>
        <label>Paramètres de l'application</label>
        <name>ApplicationSettings</name>
    </lifeSciConfigCategories>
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
