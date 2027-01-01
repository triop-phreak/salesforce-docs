---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e9b18cc93baed8bead57b3cf271b5ae780f02f13000a2ee8cfc54d8346b9964
title: Setup and Configure Merchants - Portugal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_setup_and_configure_merchants_portugal.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_setup_and_configure_merchants_portugal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 103b8a3f0662aaccf45d37b07d0cb322a28cbd07d64222eb09a1a30d221c9c3b
description: Set up the ATCUD for each register and document type by sharing the required information with your Point of Sale Customer Success Manager
products:
  - Commerce
release: "264"
---
# Setup and Configure Merchants - Portugal

Set up the ATCUD for each register and document type by sharing the required information with your Point of Sale Customer Success Manager

Document series are established for each document type and assigned to a specific register. Document types include:

- Sale in Online mode (Prefix FR-A)
- Return in Online mode (Prefix RD-A)
- Sale in Offline mode (Prefix FRM-AO)
- Return in Offline mode (Prefix RDM-AO).

Document series are established for each document type and assigned to a specific register. Document types include:

- Sale in Online mode (Prefix FR-A)
- Return in Online mode (Prefix RD-A)
- Sale in Offline mode (Prefix FRM-AO)
- Return in Offline mode (Prefix RDM-AO).

Each document series must be registered on the Portugal tax site, and upon registration, the client will receive the ATCUD (a unique code) for each series. The information required for registering a document series includes:

- Sale Document
    
    - (FR A-\\<StoreID\\>-\\<RegisterID\\>/\\<SequentialDocumentno.\\>)
        
        - Where SequentialDocumentno. starts at 00000001 (at launch).
    - SAFT document type FR
    - Beginning Date: Go live date
- Return Document
    
    - (RD A-\\<StoreID\\>-\\<RegisterID\\>/\\<SequentialDocumentno.\\>)
    - SAFT document type NC
    - Beginning Date: Go live date
- Offline Sale Document
    
    - (FRM AO-\\<StoreID\\>-\\<RegisterID\\>/\\<SequentialDocumentno.\\>)
    - SAFT document type FR
    - Beginning Date: Go live date
- Offline Return Document
    
    - (RDM AO-\\<StoreID\\>-\\<RegisterID\\>/\\<SequentialDocumentno.\\>)
    - SAFT document type NC
    - Beginning Date: Go live date

To set up the ATCUD for each register and document type, share this information with your Customer Success Manager.

If a new register is added in Portugal, it's crucial to first register the document series with the Portuguese tax authorities and provide the ATCUD to your Customer Success Manager.

## Configuration process - Point of Sale CMS

Point of Sale CMS groups fiscalization settings in one place. The navigation path you use depends on whether you’re setting up fiscalization for the first time.

1. For new merchants, go to **Integrations > Fiscalization** and create a configuration. If you can’t create a configuration, switch to a merchant region that supports fiscalization. For example, a U.S. merchant region that doesn’t support fiscalization won’t allow you to create one.
2. For legacy merchants, go to **Store Management > Store Settings > Fiscal.**
    1. Expand All and enable/configure these settings:
        
        Enabling Fiscalization
        
        Enter all prefixes
        
        Tax Identifier (merchant tax ID) ![Enable Fiscaliztion and Merchant Tax ID](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_tax_id_portugal.png)
    2. Expand Portugal and enable or configure the following settings:
        
        - Enter the **Merchant Tax ID** in Portugal
        - **Registered Company name** in Portugal
        - **No Receipt Return** window in days (for example 30 or 60— the number can be a max of 365)
        - Enter **Point of Sale Tax Identifier** (value of 770011632)
        - For **Portugal Tax Exemption Reason**, enter the below text:
            
            - ```
                *M01-Artigo 16.o n.o 6 do CIVA (Ou similar),M02-Artigo 6.o do Decreto‐Lei n.o 198/90, de 19 de Artigo 6.o do Decreto‐Lei n.o 198/90, de 19 de Junho,M03-Exigibilidade de caixa,M04-Isento Artigo 13.o do CIVA (Ou similar),M05-Isento Artigo 14.o do CIVA (Ou similar),M06-Isento Artigo 15.o do CIVA (Ou similar),M07-Isento Artigo 9.o do CIVA (Ou similar),M08-IVA - Autoliquidação,M09-IVA ‐ Não confere direito a dedução,M10-IVA - Regime de isenção,M11-Regime particular do tabaco,M12-Regime da margem de lucro - Agências de Viagens,M13-Regime da margem de lucro - Bens em segunda mão,M14-Regime da margem de lucro - Objetos de arte,M15-Regime da margem de lucro - Objetos de coleção e antiguidades,M16-Isento Artigo 14.o do RITI (Ou similar),M99-Não sujeito; não tributado (Ou similar) *
                ```

## Layouts

1. Set up [Customer Information](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_customer_info_sales.htm&release=264.0.0&type=5 "Configure a layout to show customer information such as name, email address, address, and other details to show associates in the Point of Sale (POS) app during a sale.") and [Cart Option](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_custom_cart_options.htm&release=264.0.0&type=5 "Add features that appear on the right side panel of the POS app, such as overrides, void cart, tax-exempt, and so on.") layout to get the customer's full name and related Tax/VAT identifier information.
2. Configure the layouts configured in Staging and Production environments across all app configs.

## Print Receipt Configuration

For printing the Fiscal QR code on printed receipts, add specific fiscal tags to the receipt template (more details on the printed receipt template can be found [here](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_receipt.htm&release=264.0.0&type=5 "Customize Point of Sale receipts to enhance customer experiences. Configure store-level print receipts and use templates for order returns. The Receipt Layout editor allows you to tailor headers, footers, and item details. Understand common challenges and best practices for clear and readable receipts, including managing returns and exchanges.")).

- :ps\\\_fiscal\\\_label
- :ps\\\_fiscal\\\_value![Receipt Configuration Fiscal Tags](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_germany_receipt_tag_example.png)