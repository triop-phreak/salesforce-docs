---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f056a383115174eba41ec22e0eb68a621af99a0864828dac6052547c7d076109
title: Meta Tag Syntax for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_meta_tag_rule_syntax.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_meta_tag_rule_syntax.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0524a4d9a314674499bf90366bbb4086f50845cd92194bea8a62f496ad36913b
description: The rule syntax supports the following different operations that are optimized for page meta tag content generation. Also, script operators are not valid for each scope.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Meta Tag Syntax for B2C Commerce

The rule syntax supports the following different operations that are optimized for page meta tag content generation. Also, script operators are not valid for each scope.

For example, _site_ is available for each scope, while _category_ is available for PLP and PDP and not for CLP or CDP, as follows:

- All scopes
    - script operators: or, and, else, if-then, equals
    - access to Site context
    - access to Host context
    - print a static Constant value
    - access to original request URL
- List pages
    - access to search refinements
    - access to search phrase
- Product list and detail pages
    - access to category object
- Content list and detail pages
    - access to folder object
- Product detail pages
    - access to product object
    - access to the product price
    - access to the product image URL
- Content detail pages
    - access to content object

The page meta tag rule has both static and dynamic elements. Static elements are printed directly and dynamic elements must be defined within the script syntax: `${dynamic-expression-here}`. The _dynamic-expression_ can contain operators and objects as follows.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note For a page meta tag of type _JSON-LD_, enter the rule as multi-line JSON that uses the same page meta tag rule expressions. B2C Commerce preserves the line breaks and indentation, validates that the resolved output is well-formed JSON, and escapes unsafe characters before rendering the JSON in a `<script type="application/ld+json">` block. See [JSON-LD (JSON for Linked Data) Tags](https://help.salesforce.com/s/articleView?id=cc.b2c_json_ld_structured_data.htm&release=264.0.0&type=5 "With JSON-LD, you can embed structured product and page data in a B2C Commerce page. Search engines and AI answer engines, such as ChatGPT and Perplexity, can then read facts such as product name, price, and availability directly, instead of inferring them from the page's HTML. Structured data improves organic discoverability, supports answer engine optimization (AEO) and generative engine optimization (GEO), and can enable rich results such as product cards and breadcrumbs.").

## Static Text

Static text is typically used with a dynamic element, such as `'Some static text with dynamic part ${expression} here.'`

If _expression_ is empty, the content, `'Some static text with dynamic part here.'` is generated.

If _expression_ evaluates to `'Dynamic String Value`', the content, `'Some static text with dynamic part Dynamic String Value here.'` generates.

When creating rules, print specific static text if something evaluates _true_, such as in `Constant('constant text')`.

As an example:

```
Static text and ${Constant('static text in rule')} here.
```

Generates as:

```
Static text and static text in rule here.
```

## Dynamic Text

With page meta tags, dynamic text enables you to access to the _Product_, _Category_, _Folder_, _Content_, and _Site_ objects and their values. All defined system and custom values are available, except defined passwords and unsupported values, for example:

```
Product.brand
Product.pageDescription
...
Product.custom.washingInstructions
...
```

The following script:

```
Find ${Product.name} in ${Category.displayName} today | ${Site.displayName}
```

Generates the content:

```
Find Apple iPod Classic in iPod & MP3 Players today | SiteGenesis' for product 'apple-ipod-classic' in SiteGenesis.
```

Supported Object Attributes

 
| Value Type | Supported |
| --- | --- |
| String | Yes |
| Text | Yes |
| HTML | No |
| Integer | Yes |
| Number | Yes |
| Boolean | Yes |
| Date | No |
| Date+Time | No |
| Image | No |
| Email | Yes |
| Password | No |
| Set of Strings | Yes |
| Set of Integers | Yes |
| Set of Numbers | Yes |
| Enum of Strings | Yes (Only if Multiple is not marked) |
| Enum of Integers | Yes (Only if Multiple is not marked) |

## Convenience Objects

Some information is not directly available on the object itself or is only accessible with further effort. For this information, you can use convenience object expressions within the script.

For the Convenience Object ProductImageURL:

```
ProductImageURL.viewtype
```

The following script:

```
${ProductImageURL.medium}
```

Generates the content:

```
https://www.site-genesis.com/on/company.static/-/Sites-electronics-catalog/default/dw32ee7837/images/medium/ipod-classic-silver.jpg'
 for product 'apple-ipod-classic' in SiteGenesis.
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If ProductImageURL.viewtype is used by clicking App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then going to **Merchant Tools** | **Site** | **SEO & Discoverability** | **Page Meta Tag Rules** replace viewtype with the specific value defined by clicking App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then going to **Merchant Tools** | **Site** | **Products and Catalogs** | **Catalogs** | **Image Settings**.

For the Convenience Object ProductPrice:

```
 ProductPrice.min
 ProductPrice.max
 ProductPrice.currency
```

The following script:

```
${ProductPrice.min} ${ProductPrice.currency}
```

Generates the content:

```
'199.00 USD' for product 'apple-ipod-classic' in SiteGenesis.
```

The Convenience Object SearchRefinement supports two optional arguments: the delimiter, followed by the text into which the values are added:

```
 SearchRefinement.refinementID
 SearchRefinement.refinementID(',')
 SearchRefinement.refinementID(',', 'for the refinements ?') ... values are printed into the question mark placeholder
```

The following script:

```
${SearchRefinement.refinementColor(' and ', 'for the color ?')}
```

Generates the content _''_ for the search page without any selection. If the color _black_ is selected, the content `'for the color black'` generates. If _blue_ is later selected, the content `'for the color black and blue'` generates.

The Convenience Object SearchPhrase supports one optional argument that defines the text into which the value is added:

```
 SearchPhrase
 SearchPhrase('for the search phrase ?')
```

The following script:

```
${SearchPhrase('for the search phrase ?')}
```

Generates empty content for the search page without a search phrase. If the search phrase _shoes_ is added, the content `'for the search phrase shoes'` generates.

For the Convenience Object OriginalRequestURL:

```
OriginalRequestURL
```

The following script:

```
${OriginalRequestURL}
```

Generates the following content if this is the request URL:

```
http://www.sitegenesis.com/mens/
```

The URL is printed exactly as requested.

## OR Expression

The logical OR expression means the left or right side must evaluate _true_. This expression supports a one-argument constructor, defining the static text printed between the left and right side if both are available.

```
 leftExpression OR rightExpression
            leftExpression OR(' delimiter ') rightExpression
```

The following script:

```
Find ${Product.name OR(' in ') Category.displayName} today | ${Site.displayName}
```

Generates the content:

```
'Find Apple iPod Classic in iPod & MP3 Players today | SiteGenesis' for product 'apple-ipod-classic
```

When the category _displayName_ is removed from the corresponding category, the following content generates:

```
'Find Apple iPod Classic today | SiteGenesis'
```

## AND Expression

The logical AND expression, which means the left and right side must evaluate _true_. This expression supports a one-argument constructor, defining the static text printed between the left and right side.

```
 leftExpression AND rightExpression
            leftExpression AND(' delimiter ') rightExpression
```

The following script:

```
Find ${Product.name AND(' in ') Category.displayName} today | ${Site.displayName}
```

Generates the content:

```
'Find Apple iPod Classic in iPod & MP3 Players today | SiteGenesis' for product 'apple-ipod-classic'.
```

When the category _displayName_ is removed from the corresponding category, the following content generates:

```
'Find today | SiteGenesis'
```

## ELSE Expression

The logical fallback expression, which means that if the left side evaluates false, evaluate the right side.

```
 leftExpression ELSE rightExpression
            expression1 ELSE expression2 ELSE
            expression3 ELSE expression4 ... there is no limit
```

The following script:

```
Find ${Product.name AND(' in ') Category.displayName ELSE Product.ID AND(' in ') Category.ID} today | ${Site.displayName}
```

Generates the content:

```
'Find Apple iPod Classic in iPod & MP3 Players today | SiteGenesis' for product 'apple-ipod-classic'.
```

When the category _displayName_ is removed from corresponding category, then the following content generates:

```
'Find apple-ipod-classic in electronics-digital-media-players today | SiteGenesis'
```

## IF-THEN Expression

The logical _if true, then do something else_ expression, which means that if the left side evaluates _true_, then evaluate the right side.

```
IF leftExpression THEN rightExpression
```

The following script:

```
${IF SearchRefinement.refinementColor OR SearchPhrase THEN Constant('noindex,nofollow') ELSE Constant('index,follow')}
```

Generates the content `'index,follow'` if no color is selected and no search phrase is set. If color or search phrase is set, the content `'noindex,nofollow'` generates.

ENDIF Expression

IF-THEN-ELSE expressions now support nesting, using the ENDIF operator as a logical closing element.

```
IF expression THEN IF otherExpression THEN [...] ELSE [...] ELSE [...] ENDIF ELSE [...] ENDIF
```

## EQ Expression

The logical _equals check_ expression.

```
leftExpression EQ rightExpression
```

The following script:

```
${IF ProductPrice.min EQ ProductPrice.max
            THEN ProductPrice.min ELSE ProductPrice.min
            AND('-') ProductPrice.max} ${ProductPrice.currency}
```

Generates the content `'199.00 USD'` for product `'apple-ipod-classic'`. For a product with a min price `'90'` and max price '`120'`, the content '`90.00-120.00 USD'` generates.

CONTAINS Operator

The `CONTAINS` operator indicates a search for any of the specified words or phrases within a particular property. If no operator is specified, the `CONTAINS` operator is assumed

```
IF SearchPhrase EQ Constant('shoes') THEN ... ELSE ... IF SearchPhrase CONTAINS Constant('shoes') THEN ... ELSE ...
```