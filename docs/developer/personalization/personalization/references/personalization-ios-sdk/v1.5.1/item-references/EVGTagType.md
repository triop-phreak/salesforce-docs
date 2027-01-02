---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7adef2e6177ec04bccab2e951761fc46401ec1b3b77210007d8668364ce31834
title: EVGTagType Constants Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.5.1/item-references/EVGTagType.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGTagType.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e250afd1116c57a66d9a22fb5bf7a9c74d727727268c5d7ad8b82135cc257de1
products:
  - Salesforce Personalization
---
# EVGTagType Constants Reference

| Declared in  | References            |
| ------------ | --------------------- |
| `EVGItems.h` | [`EVGTag`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGTag.md) |

## EVGTagType

Specifies which type a tag belongs to.

### Definition

```c
typedef NS_ENUM(NSInteger, EVGTagType ) {
   EVGTagTypeBrand,
   EVGTagTypeItemClass,
   EVGTagTypeGender,
   EVGTagTypeStyle,
   EVGTagTypeAuthor,
   EVGTagTypeKeyword,
   EVGTagTypeContentClass,
};
```

### Constants

| Constant                 | Description                                                                                                                                                                                                     | Declared in |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `EVGTagTypeBrand`        | A manufacturer, for example “Nike”.                                                                                                                                                                             | EVGItems.h  |
| `EVGTagTypeItemClass`    | A custom type of item in addition to the ones predefined by Evergage. For instance, “Concert”.                                                                                                                  | EVGItems.h  |
| `EVGTagTypeGender`       | The gender the item is intended for. For instance, “Male”, “Female”, “Unisex”. Available in 1.2.0                                                                                                               | EVGItems.h  |
| `EVGTagTypeStyle`        | A distinctive appearance. For example, furniture styles might be “Retro”, “Art Deco” and “Shaker”.                                                                                                              | EVGItems.h  |
| `EVGTagTypeAuthor`       | A person who wrote an article or blog.                                                                                                                                                                          | EVGItems.h  |
| `EVGTagTypeKeyword`      | A word or short phrase describing an item. These might be curated or added by individual users. For example, if the topic was sewing there might be a keyword tag for “needlepoint” and another for “patterns”. | EVGItems.h  |
| `EVGTagTypeContentClass` | The type or format of an article or blog. For example, “ebook”, “pdf”, “whitepaper”. Available in 1.2.0                                                                                                         | EVGItems.h  |

**See Also**

- [`EVGTag`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGTag.md)
