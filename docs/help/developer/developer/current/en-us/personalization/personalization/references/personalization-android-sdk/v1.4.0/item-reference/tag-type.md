---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77234e31c9e01374be9705a0592fe17e604eba75968072b7611ac89494d90c3d
title: Annotation Type Tag.Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.4.0/item-reference/tag-type.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tag-type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 099e3e3816109d5778452b0307f7140a461c820706583e2be050ac82177fe544
products:
  - Salesforce Personalization
---
# Annotation Type Tag.Type

Specifies which type a tag belongs to.

```java
@Retention(value=SOURCE)
public static @interface Tag.Type
```

## Fields

- [`Brand`](#brand)
- [`ItemClass`](#itemclass)
- [`Gender`](#gender)
- [`Style`](#style)
- [`Author`](#author)
- [`Keyword`](#keyword)
- [`ContentClass`](#contentclass)
- [`Size`](#size)

### Brand

```java
public static final java.lang.String Brand
```

A manufacturer, for example `Nike`.

### ItemClass

```java
public static final java.lang.String ItemClass
```

A custom type of item in addition to the ones predefined by Marketing Cloud Personalization. For instance, `Concert`.

### Gender

```java
public static final java.lang.String Gender
```

The gender the item is intended for. For instance, `Male`, `Female`, `Unisex`.

### Style

```java
public static final java.lang.String Style
```

A distinctive appearance. For example, furniture styles might be `Retro`, `Art Deco` and `Shaker`.

### Author

```java
public static final java.lang.String Author
```

The person who wrote the article or blog.

### Keyword

```java
public static final java.lang.String Keyword
```

A word or short phrase describing an item. These might be curated or added by individual users. For example, if the topic was sewing there might be a keyword tag for `needlepoint` and another for `patterns`.

### ContentClass

```java
public static final java.lang.String ContentClass
```

The type or format of an article or blog. For example, `ebook`, `pdf`, `whitepaper`.

### Size

```java
public static final java.lang.String Size
```

Size of the item. For instance, `Small`, `Medium`, `Large`.
