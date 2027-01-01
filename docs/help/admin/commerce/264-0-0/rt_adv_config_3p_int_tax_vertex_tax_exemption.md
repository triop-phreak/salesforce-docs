---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dca36b6224a85df0c8a443bdfd9b715d10a7191082122231f7a800125d298dd1
title: Set Up Vertex Tax Exemption for Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_tax_vertex_tax_exemption.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_vertex_tax_exemption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7ad2553e1eb71c5efe6d761629affb841ba468e0f3fc91893bfb5a1d6cc6532
description: Configure tax exemption for Point of Sale, including partial tax exemption and fees, both supported in online mode. Offline mode uses previously downloaded tax rates.
products:
  - Commerce
release: "264"
---
# Set Up Vertex Tax Exemption for Point of Sale

Configure tax exemption for Point of Sale, including partial tax exemption and fees, both supported in online mode. Offline mode uses previously downloaded tax rates.

## Configure Exemption in the Vertex Portal

Define exemptions for specific products or customers.

1. Go to **My Enterprise** | **Customers**.
2. Click **Add** to create a code for exempted customers.
3. Enter a **Code** and **Name** (for example, C for Tribal Government).
4. Under **Taxpayer**, select an entity created in [Create Taxpayer Entity](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_vertex_setup.htm&release=264.0.0&type=5).
5. Under **Taxability**, set it to "100% Exempt".

## Connect the Exemption in POS CMS

Link the Vertex exempt code to Point of Sale so CMS applies it during checkout.

1. Go to **Store Management** | **Tax** | **Tax Exemption Configuration**
2. Create an exemption by referring to this article.
3. Ensure the **Exempt Code** field matches the value in the **Code** field set up in [Configure Exemption in the Vertex Portal](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_vertex_tax_exemption.htm&release=264.0.0&type=5).
    
    ![A form shows exemption details, including tax classes and tax names.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_3p_int_tax_vertex_exemption.png)