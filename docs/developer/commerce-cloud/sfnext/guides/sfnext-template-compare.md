---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e881f5b1927dd1e8573ed92ba242bb8d8f1053f7361a97e020192c62e9e699b
title: Storefront Next Template Features
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-template-compare.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-template-compare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d463829c0de3c448c6d46c8664b1ee173b292102ab2fa70c00a1539dab88589d
products:
  - B2C Commerce
---
# Storefront Next Template Features

When you create a storefront in Business Manager, choose a template that matches your storefront's needs and how you sell your products. Each template provides features for shoppers, and sets the page layout, visual theme, and product attributes shoppers use to browse and buy.

To select a template in Business Manager, click App Launcher, and then select **Administration > Sites > Storefronts > New Storefront**. To preview a layout, click **View Demo**. Then choose a template by clicking **Use Template**. See [Create Storefront Next in Business Manager with a GitHub Repository](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-quick-start-create-bm-github.md) or [Create Storefront Next in Business Manager with Local Code](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-quick-start-create-bm.md).

To select a template in the CLI, choose a template from the list of templates given in the terminal. See [Explore Storefront Next Code Locally](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-quick-start-create-sf.md) and [Command-Line Interface (CLI) Reference](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-cli.md).

## Select a Template

Check out the features included in each template.

| Template                                                                               | When to Use                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Foundations](https://github.com/SalesforceCommerceCloud/storefront-next-foundations)  | Use Foundations when you want the full commerce toolkit with no vertical theme applied so that you can configure the storefront your way. The Foundations template isn't specific to any industry. Use it as a starting point and customize it for your storefront needs. See the [Foundations demo site](https://sfdc.co/55pxc).                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| [Retail Next](https://github.com/SalesforceCommerceCloud/storefront-next-template)     | Use Retail Next when you want a template that contains a general retail layout and includes a home page, a Product Listing Page (PLP), and a Product Detail Page (PDP) as the default layout. It includes rich media galleries, ratings and reviews, built-in Buy Online, Pick Up In Store feature and approaching discounts components. The My Account page shows orders, addresses, payment methods, and a wishlist. This template is the base template for other templates. It is the standard for Page Designer content blocks, page variations, and the Storefront Next extension model. Built-in BOPIS (Buy Online, Pick Up In Store) messaging and native "Approaching Discounts" components. See the [Retail Next demo site](https://sfdc.co/storefront-next-demo). |
| [Beauty Next](https://github.com/SalesforceCommerceCloud/storefront-next-beauty)       | Use Beauty Next when you want a variant-rich template that offers ingredient transparency. The product variants that this template offers include shade-related attributes, such as shade name and undertone, and a shade selector for mobile use. Includes a thumb-zone shade selector for mobile users. Product media and variant states update instantly without a full page reload. With the sticky buy bar, the selected shade, price, stock, and add-to-cart button are within reach. See the [Beauty Next demo site](https://sfdc.co/storefrontnext-beauty).                                                                                                                                                                                                         |
| [Footwear Next](https://github.com/SalesforceCommerceCloud/storefront-next-footwear)   | Use Footwear Next when you want shoppers to be able to determine whether a product fits. Includes a multi-system size guide drawer for US, UK, EU, CM size systems, and a community-driven fit confidence indicator. Shoppers choose size, width, and color, compare performance details, and browse by activity such as running or trail. Uses a colorway strip with live hero-image swapping and performance spec cards for technical visualizations (cushioning, heel drop, and terrain). See the [Footwear Next demo site](https://sfdc.co/bctUqU).                                                                                                                                                                                                                     |
| [Furniture Next](https://github.com/SalesforceCommerceCloud/storefront-next-furniture) | Use Furniture Next when your brands need room-set imagery, detailed dimensions and material specifications, delivery services, and financing options. Shoppers compare dimensions, configure size, fabric, and legs, browse by room, and choose delivery and services. See the [Furniture Next demo site](https://sfdc.co/bGMvs7).                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| [Luxury Next](https://github.com/SalesforceCommerceCloud/storefront-next-luxury)       | Use Luxury Next when you sell high-value products, such as watches, and want editorial storytelling, concierge services, and boutique appointments. Includes a watch finder, a watch configurator with compatible straps, a case-size visualizer, and certification and movement details on the product detail page. Products can be reserved for a boutique appointment instead of online checkout, or shown with price on request. Shoppers can find and book boutique appointments, and join a waitlist. See the [Luxury Next demo site](https://sfdc.co/storefront-next-luxury). <br/>(An appointment booking integration that uses the Salesforce org isn't available currently but will be released at a later time.)                                                 |

## Product Attributes

Each section describes the catalog attributes to set on products in your catalog. Map these catalog attributes so that the catalog can show them.

### Foundations Attributes

The Foundations template doesn't define `c_materials`.

| Attribute                                                                                                 | What the Storefront Displays                                                                               |
| --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Color and size                                                                                            | Variation choices on the product detail page, product listing page, and cart                               |
| `c_refinementColor`                                                                                       | Color filter on the product listing                                                                        |
| `c_isNew`, `c_isSale`, `c_isLimited`, `c_isExclusive`, `c_isTrending`, `c_isBestSeller`, `c_isOutOfStock` | Badges on the product tile, such as New, Sale, Limited, Exclusive, Trending, Best Seller, and Out of Stock |

### Retail Next Attributes

| Attribute                                                                                                 | What the Storefront Displays                                                                                |
| --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Color and size                                                                                            | Variation choices on the product detail page, product listing page, and cart                                |
| `c_refinementColor`                                                                                       | Color filter on the product listing. Values include black, blue, green, red, white, beige, brown, and navy. |
| `c_materials`                                                                                             | Material composition                                                                                        |
| `c_careInstructions`, `c_specifications`                                                                  | Care instructions and specifications in the product details                                                 |
| `c_isNew`, `c_isSale`, `c_isLimited`, `c_isExclusive`, `c_isTrending`, `c_isBestSeller`, `c_isOutOfStock` | Badges on the product tile, such as New, Sale, Limited, Exclusive, Trending, Best Seller, and Out of Stock  |

### Beauty Next Attributes

| Attribute       | What the Storefront Displays                                                                          |
| --------------- | ----------------------------------------------------------------------------------------------------- |
| Color and size  | Variation choices on the product detail page. The size value name can describe volume, such as 10 ml. |
| `c_ingredients` | Ingredients. Separate lines become a bulleted list.                                                   |
| `c_howToUse`    | How to use                                                                                            |
| `c_keyBenefits` | Key benefits. Separate lines become a bulleted list.                                                  |
| `c_skinType`    | Skin type in the product details                                                                      |
| `c_pdpFinish`   | Finish in the product details                                                                         |
| `c_coverage`    | Coverage in the product details                                                                       |
| `c_size`        | Size in the product details                                                                           |

### Footwear Next Attributes

| Attribute                                                              | What the Storefront Displays                                                    |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Size, width, and color                                                 | Variation choices on the product detail page, product listing page, and cart    |
| `c_cushioning`, `c_heelDrop`, `c_weight`, `c_supportType`, `c_terrain` | Performance details such as cushioning, heel drop, weight, support, and terrain |
| `c_fitFeedback`                                                        | Fit feedback on the product detail page                                         |
| `c_sizeChart`                                                          | Size chart in the size guide                                                    |

### Furniture Next Attributes

| Attribute                                                                           | What the Storefront Displays                                                                                                                          |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Size, fabric, and leg style                                                         | Configuration choices, with fabric grouped by family                                                                                                  |
| `c_width`, `c_depth`, `c_height`, `c_dimensionUnit`                                 | Width, depth, and height on the product listing page, product detail page, and cart. `c_dimensionUnit` sets the unit and defaults to inches.          |
| `c_widthCm`, `c_depthCm`, `c_heightCm`, `c_seatHeightCm`, `c_armHeightCm`           | Metric dimensions in the product details                                                                                                              |
| `c_seatHeight`, `c_armHeight`                                                       | Seat height and arm height on the product detail page                                                                                                 |
| `c_weight`, `c_weightKg`                                                            | Weight in pounds and kilograms                                                                                                                        |
| `c_style`, `c_room`                                                                 | Style, which the "You Might Also Like" recommendations match on, and room, which is used for recommendations when the product has no primary category |
| `c_materialFrame`, `c_materialFill`, `c_materialUpholstery`                         | Frame, fill, and upholstery materials                                                                                                                 |
| `c_assemblyRequired`, `c_assemblyDifficulty`, `c_assemblyTime`, `c_assemblyTools`   | Whether assembly is required, and the difficulty, time in minutes, and tools needed                                                                   |
| `c_leadTimeDays`, `c_quickShip`                                                     | How long a made-to-order item takes to ship, and whether an in-stock item ships without a lead time                                                   |
| `c_addonServiceProductIds`                                                          | Service add-ons, such as assembly, that shoppers can add to the product                                                                               |
| `c_fabricFamily`, `c_swatchProductIds`, `c_swatchImages`, `c_hideFromSearchResults` | Fabric swatches. Swatch products carry the fabric family, and `c_hideFromSearchResults` keeps them out of search results.                             |

### Luxury Next Attributes

The examples in this section describe watches. The template also accepts alternative attribute names. For example, `c_movement` works in place of `c_movementType`.

| Attribute                                                                                                           | What the Storefront Displays                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `c_collection`, `c_referenceNumber`                                                                                 | Collection, such as Heritage, Sport, Dive, Aviation, Complications, or Ladies, and the reference number                                                            |
| `c_isLimitedEdition`                                                                                                | Limited-edition flag on the product                                                                                                                                |
| `c_movementType`, `c_movementCaliber`, `c_powerReserve`, `c_frequency`, `c_jewels`                                  | Movement details, such as type, caliber, power reserve in hours, frequency, and number of jewels                                                                   |
| `c_caseDiameter`, `c_caseThickness`, `c_lugWidth`, `c_caseMaterial`, `c_caseback`, `c_crystal`, `c_waterResistance` | Case details, such as diameter, thickness, lug width, material, caseback, crystal, and water resistance. The case-size visualizer uses the diameter and lug width. |
| `c_dialColor`, `c_complications`, `c_bandType`                                                                      | Dial color, complications, and bracelet or band type on the product detail page                                                                                    |
| `c_certification`, `c_certNumber`, `c_certLab`, `c_certificationDetails`                                            | Certification section on the product detail page. `c_certificationDetails` holds the badge label, detail rows, and an optional verification link.                  |
| `c_boutiqueOnly`, `c_priceOnRequest`                                                                                | Products reserved for a boutique appointment with no online checkout, and products that show price on request                                                      |
| `c_isStrap`, `c_compatibleMasters`                                                                                  | Strap products, and the IDs of the master watches that each strap fits. Straps appear in the strap selector and stay available for online checkout.                |
| `c_pdpQuestions`                                                                                                    | Suggested questions on the product detail page                                                                                                                     |
| `c_showInMenu`, `c_slotBannerImage`, `c_headerMenuBanner`                                                           | Category attributes. `c_showInMenu` set to `false` hides a category from the navigation menu, and the banner image appears in the mega menu.                       |
| `c_supportedWorkTypes`, `c_durationMinutes`, `c_facadeImage`                                                        | Store attributes for the appointment types a boutique supports and for its facade image, and product attribute for appointment length in minutes                   |
