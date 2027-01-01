---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f151086572e4e8c3db45a47ae4f401863173201f733aaa7a90eab98e1384c3ea
title: Create Catalogs and Products for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_catalogs_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8da9b2316a718bef1dc77391bf8eea31574a5fffb263e93942104014734f4627
description: Create and customize loan products and catalogs for Digital Lending.
products:
  - Financial Services
release: "264"
---
# Create Catalogs and Products for Digital Origination for Lending

Create and customize loan products and catalogs for Digital Lending.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

## Before You Begin

Learn more about the key features of Product Catalog Management and how they work together, check out [Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_introduction.htm&language=en_US).

To show applicants products and catalogs from your external system, review [Omnistudio Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_flexcards_24388.htm&language=en_US) to learn how to configure the Flexcards to meet your business needs.

## Design Your Catalog

Start by creating a catalog to organize your loan offerings. Then add products to the catalog, such as a personal loan or home equity line of credit.

To help applicants find the right product, create categories and subcategories within the catalog. For example, group products by loan type or purpose.

Define attributes for each product, such as loan amount range, loan term, and interest rate type. Assign values to these attributes so that applicants see accurate product details.

To speed up future product creation, create a product classification template. A classification defines a reusable set of attributes that you can apply to similar loan products.

## Get Started

To build a working catalog, complete these tasks in order. Return to this page to track your progress.

## Explore and Learn

Watch this video to understand how Product Catalog Management works for Digital Origination for Lending.

If you aren't able to watch the video in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/play_btn.png) Product Catalog Management for Digital Lending: A Quick Tour](https://salesforce.vidyard.com/watch/k5mqUdnzswKGPabUnLBaKR).

- **[Use Case Example Catalogs and Products for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_example.htm&release=264.0.0&type=5)**  
    To understand how products and catalogs are created and managed for Digital Origination for Lending, review the scenario of a customer applying for a personal loan, and then learn how to set it up.
- **[Assign Product Catalog Permissions for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_assign_permission.htm&release=264.0.0&type=5)**  
    Assign Product Catalog Management Designer permission set to users who configure products and product catalogs.
- **[Create a Catalog for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_create_catalog.htm&release=264.0.0&type=5)**  
    A catalog is a collection of the products that you sell, organized into categories for easier findability. You must create a catalog before you create catalog categories and assign products to them. Use Product Catalog Management to create and manage your catalogs.
- **[Create Catalog Categories and Subcategories for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_categories.htm&release=264.0.0&type=5)**  
    To organize and group products in your catalog, create catalog categories and catalog subcategories. You can assign products to more than one catalog category and subcategory. The Categories tab shows a hierarchical view of categories that can be expanded or collapsed to display or hide the catalog subcategories.
- **[Create a Product for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_product.htm&release=264.0.0&type=5)**  
    Products are all the items and services that you sell to customers. Products can also be non-sellable. There are two types of products: simple products and bundled products. Simple products don’t have an associated product hierarchy while bundled products generally have one. Bundled products are a group of products that are sold together as one unit.
- **[Create Loan Term Attribute Picklists for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_loan_term_picklist.htm&release=264.0.0&type=5)**  
    Create loan term attribute picklist values of 12 Months, 24 Months, and 36 Months. A picklist represents all possible values for an attribute when an attribute can have multiple values. Users choose from one of these values when buying a product. You must define picklists before creating picklist attributes.
- **[Define and Update Product Attributes for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_define_attributes.htm&release=264.0.0&type=5)**  
    Attributes capture the characteristics or properties of products. Define details such as attribute name, label, and data type when creating an attribute. Create Minimum Loan Amount, Maximum Loan Amount, and LoanTerm attributes and update the OmniScript Name attribute.
- **[Create Offer Validity Attribute for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_offer_attribute.htm&release=264.0.0&type=5)**  
    Use the OfferValidPeriod product attribute to configure the validity in days for an offer generated for a product. When the OfferValidPeriod attribute is configured for the product, the pricing engine uses the OfferValidPeriod attribute and populates the offer's valid start date and end date.
- **[Create Omniscript Name Attribute for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_omniscipt_name_attribute.htm&release=264.0.0&type=5)**  
    Use the OmniScriptName product attribute to configure the loan intake process.
- **[Create Personal Loans Product Classification for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_classifications.htm&release=264.0.0&type=5)**  
    A product classification is a template that you use to create similar products. Create a product classification to which you can assign attributes and base products on.
- **[Assign and Edit Attributes in the Personal Loans Product Classification for Digital Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_edit_attributes.htm&release=264.0.0&type=5)**  
    Product classifications hold a collection of attributes that describe the general properties of products. You can assign individual attributes to a product classification or a collection of attributes through attribute categories. Customize the default values to meet the needs of your company.
- **[Add Product Classification to Personal Loan Product for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_classification_loan.htm&release=264.0.0&type=5)**  
    Assign the Personal Loans Product Classification to the product you created in Create Personal Loans Product Classification for Digital Lending, for example, Personal Loan.
- **[Assign Products to Catalog Categories for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_assign_categories.htm&release=264.0.0&type=5)**  
    Organize products by assigning them to catalog categories and subcategories.
- **[Considerations and Limitations for Catalogs and Products for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_considerations.htm&release=264.0.0&type=5)**  
    There are certain points to consider when you set up when you set up catalogs and products for Digital Origination for Lending for Financial Services Cloud.