---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b145d392df43af151809e647e06277e58bef887ff0d23b2525f7f8f12e00902
title: Set Up Vertex for Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_tax_vertex_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_vertex_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 757abe4c606a720ef1e7571e3f2e9da23ff190022cdfeed9782cab83ee280680
description: Configure your taxpayer entity, product classes, and category mappings in the Vertex portal before connecting Vertex to Point of Sale.
products:
  - Commerce
release: "264"
---
# Set Up Vertex for Point of Sale

Configure your taxpayer entity, product classes, and category mappings in the Vertex portal before connecting Vertex to Point of Sale.

- Modern POS App Build: 10.2.1 or greater
- Platform Support: iPad & iPhone
- Offline Support: Yes
- Technical:
    - Vertex account with tax rates already configured.
    - Product Feed file with a column for [Vertex Tax Code](https://tax-calc-api.vertexcloud.com/api/docs/index.html#section/Authentication).

To begin using Vertex for tax calculations, follow these steps in your [Vertex portal](https://app.vertexcloud.com/ui/calc-config/supplies/2024-07-10/my-enterprise/taxpayers). For further details or assistance with the setup process, reach out to a Vertex representative.

Next, [set up the tax engine in CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_vertex_cms_setup.htm&release=264.0.0&type=5 "Connect Vertex to Point of Sale by configuring the tax engine in CMS.") to connect Vertex to Point of Sale.

## Create Taxpayer Entity

The taxpayer entity is the parent configuration that all other settings link to.

1. Log in to your [Vertex portal](https://app.vertexcloud.com/ui/calc-config/supplies/2024-07-10/my-enterprise/taxpayers) and select your app.
2. Go to **My Enterprise** | **Taxpayers**.
3. Click **Add** to create a taxpayer, then enter a unique **Company Code** and **Name** for the taxpayer.
4. Specify where the taxpayer is registered to collect tax (for example, all US states) and save the taxpayer entity.

## Configure Product Classes

Define how different types of products are taxed.

1. Go to **My Enterprise** | **Taxability Drivers Management** | **Taxability Drivers**.
2. Click **Add** and set the **Driver Type** as "Product Class."
3. Enter a **Code** and **Name** for the product class (for example, Generic for clothing).
    
    The value entered for Code must match the column value configured in CMS for tax.field. Refer to [Configure Product Field Mapping](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_vertex_product_field_mapping.htm&release=264.0.0&type=5 "Map the tax class attribute from your product feed to a custom field so Point of Sale can calculate taxes correctly in offline mode.") for more details.
4. Under **Taxpayer**, select the entity you created in [Create Taxpayer Entity](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_vertex_setup.htm&release=264.0.0&type=5).
5. Under **Taxability**, define the taxability for the product class (for example, "Generally Taxable").

## Map Product Classes to Categories

Make certain product classes are correctly mapped to Vertex categories for accurate tax calculation.

1. Go to **Tax Setup** | **Taxability Mapping**.
2. Click **Add**.
3. Under **Entities**, set it to "**Product Class**".
4. Select the Product Class and map it to the appropriate Vertex category (for example, clothing).