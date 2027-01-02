---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f06212e01738fc0dd87d46830fd35db2a284363a215c1ce9a3603dc724b2cae5
title: Annotation Type Tag.Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.5.0/item-reference/tag-type.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tag-type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3fd4002162a339b9d19a03a412636d2bdb34e758fd4c5bbb84bf40adf5ce753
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
static final String Brand
```

A manufacturer. For example, `Nike`.

### ItemClass

```java
static final String ItemClass
```

A custom type of item in addition to the ones predefined by Marketing Cloud Personalization. For instance, `Concert`.

### Gender

```java
static final String Gender
```

The gender the item is intended for. For instance, `Male`, `Female`, and `Unisex`.

### Style

```java
static final String Style
```

A distinctive appearance. For example, furniture styles can be `Retro`, `Art Deco` and `Shaker`.

### Author

```java
static final String Author
```

The person who wrote the article or blog.

### Keyword

```java
static final String Keyword
```

A word or short phrase describing an item. Individual users can curate or add keywords. For example, if the topic was sewing you can add a keyword tag for `needlepoint` and another for `patterns`.

### ContentClass

```java
static final String ContentClass
```

The type or format of an article or blog. For example, `ebook`, `pdf`, and `whitepaper`.

### Size

```java
static final String Size
```

Size of the item. For instance, `Small`, `Medium`, and `Large`.
