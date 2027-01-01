---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 224204900731d840f27947abc4bb527f8a8b211875776b6351c5fd66d33fecce
title: "Example: Provide a Localized French Buying Experience"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_example_provide_a_localized_french_buying_experience.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_example_provide_a_localized_french_buying_experience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7dfae51fe3b57ec7b17fb0685b60d0d39a0918aae2471e79fc5551107b32a03
description: This example shows how data translation changes the runtime experience for French users. See how translated values appear in catalogs, categories, products, and search results. Deliver localized catalogs without duplicate configurations. Buyers benefit from intuitive search and browsing in their preferred language, reducing confusion and improving adoption.
products:
  - Revenue Cloud
release: "264"
---
# Example: Provide a Localized French Buying Experience

This example shows how data translation changes the runtime experience for French users. See how translated values appear in catalogs, categories, products, and search results. Deliver localized catalogs without duplicate configurations. Buyers benefit from intuitive search and browsing in their preferred language, reducing confusion and improving adoption.

## Export translations

From Setup, export Product2, Product Category, and related PCM entities. The XLIFF file includes base English values, such as:

```

    <trans-unit id="catalog_hardware">
    <source>Hardware Catalog</source>
    <target></target>
    </trans-unit>
    <trans-unit id="category_laptops">
    <source>Laptops</source>
    <target></target>
    </trans-unit>
    <trans-unit id="product_laptop_pro">
    <source>Laptop Pro</source>
    <target></target>
    </trans-unit>
    <trans-unit id="desc_laptop_pro">
    <source>Powerful laptop for professionals</source>
    <target></target>
    </trans-unit>
    <trans-unit id="attr_color_black">
    <source>Black</source>
    <target></target>
    </trans-unit>
   
```

## Add translations

Edit the XLIFF file and add French values in the <target> fields:

```

    <trans-unit id="catalog_hardware">
    <source>Hardware Catalog</source>
    <target>Catalogue de matériel</target>
    </trans-unit>
    <trans-unit id="category_laptops">
    <source>Laptops</source>
    <target>Ordinateurs portables</target>
    </trans-unit>
    <trans-unit id="product_laptop_pro">
    <source>Laptop Pro</source>
    <target>Ordinateur portable Pro</target>
    </trans-unit>
    <trans-unit id="desc_laptop_pro">
    <source>Powerful laptop for professionals</source>
    <target>Ordinateur puissant pour les professionnels</target>
    </trans-unit>
    <trans-unit id="attr_color_black">
    <source>Black</source>
    <target>Noir</target>
    </trans-unit>
   
```

Reimport the file and rebuild the index.

## Display the localized catalog

Configure English and French as supported languages, with English as the default language.

If a user’s org is set to a supported language, values display in that language. If a user’s org is set to an unsupported language (for example, German), values display in the default language (English).

    
| Object | Field | English (default) | French | German |
| --- | --- | --- | --- | --- |
| Catalog | Name | Hardware Catalog | Catalogue de matériel | Hardware Catalog |
| Category | Name | Laptops | Ordinateurs portables | Laptops |
| Product2 | Name | Laptop Pro | Ordinateur portable Pro | Laptop Pro |
| Product2 | Description | Powerful laptop for professionals | Ordinateur puissant pour les professionnels | Powerful laptop for professionals |
| Attribute (Picklist) | Color | Black | Noir | Black |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If a user’s org language isn’t one of the configured supported languages, Product Discovery displays values in the default language.

## Buyer’s experience in French

When a French user browses the catalog:

- The catalog shows Catalogue de matériel.
- The category shows Ordinateurs portables.
- The product shows Ordinateur portable Pro.
- Searching for portable returns the translated product.
- Filters show Noir instead of Black.

## Business impact

Admins can deliver localized catalogs without duplicate configurations. Buyers benefit from intuitive search and browsing in their preferred language, reducing confusion and improving adoption.