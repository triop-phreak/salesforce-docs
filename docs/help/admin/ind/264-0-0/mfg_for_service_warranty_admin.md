---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 687ee2c61ff2e68453bec3981449608a5febb40870bfa963c075adaf8a3523cd
title: Manage Warranties and Service Standards for Your Products and Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_for_service_warranty_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_for_service_warranty_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28e22a970903ea009fac4995c444c89d5b7efe6cade0d2af3f9714aa7562f092
description: Establish robust warranty eligibility terms and entitlements for products and assets and standardize your service operations. Manage product and asset warranties by recording warranty term details and assigning them to products, product families, or assets. Extend or restrict coverage for warranty terms based on product fault, labor effort required, or product part. Define a comprehensive set of service standards that can be accurately and consistently used in the warranty lifecycle and other operations performed by your company.
products:
  - Manufacturing
release: "264"
---
# Manage Warranties and Service Standards for Your Products and Assets

Establish robust warranty eligibility terms and entitlements for products and assets and standardize your service operations. Manage product and asset warranties by recording warranty term details and assigning them to products, product families, or assets. Extend or restrict coverage for warranty terms based on product fault, labor effort required, or product part. Define a comprehensive set of service standards that can be accurately and consistently used in the warranty lifecycle and other operations performed by your company.

- **[How Warranty Terms and Service Standards Information Is Represented in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_term_code.htm&release=264.0.0&type=5)**  
    Learn how you can capture information about products, warranty terms and entitlements, and service standards.
- **[Create a Warranty Term](https://help.salesforce.com/s/articleView?id=ind.mfg_service_manage_product_warranties.htm&release=264.0.0&type=5)**  
    Define warranty terms to specify the eligibility requirements and the entitlements you provide to rectify issues with products. Specify the labor, parts, expenses, and exchange options covered under the warranty term.
- **[Create a Warranty Term Coverage](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_warranty_term_coverage.htm&release=264.0.0&type=5)**  
    Define warranty term coverages to introduce greater granularity and flexibility to your rules on warranty eligibility and entitlement. You can extend or restrict the coverage of a warranty term based on labor effort required or expenses incurred. Specify the part of a product or the product labor code or expense code to be included or excluded in the coverage of a warranty term.
- **[Create a Product Warranty Term](https://help.salesforce.com/s/articleView?id=ind.associate_warranty_term_product_task.htm&release=264.0.0&type=5)**  
    To assign a warranty term to a product or product family, create a product warranty term. The standard warranty terms assigned to a product or product family apply to all assets for that product or product family.
- **[Create an Asset Warranty](https://help.salesforce.com/s/articleView?id=ind.associate_warranty_term_asset_task.htm&release=264.0.0&type=5)**  
    To assign a warranty term to an asset, create an asset warranty. Specify any extensions or exclusions for the assigned warranty term.
- **[Create a Code Set](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_codeset.htm&release=264.0.0&type=5)**  
    Establish a robust set of service standards that can be accurately and consistently used in various operations performed by your company. Define a code set to standardize the definition of a situation or an activity, for example for code sets for labor activities, product defects, and expenses.
- **[Create a Product Fault Code](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_product_fault_code.htm&release=264.0.0&type=5)**  
    Create product fault codes to establish standardized descriptions of the typical faults in a product. Use product fault codes to easily identity the defects in a product and sort products repairs and replacements based their faults.
- **[Create a Product Labor Code](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_product_labor_code.htm&release=264.0.0&type=5)**  
    Define product labor code to standardize the type of labor services your company offers with their estimated effort. You can specify product labor codes in warranty term coverages to extend or restrict the labor services that are covered under a warranty term.
- **[Create a Codeset Relationship](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_codeset_relationship.htm&release=264.0.0&type=5)**  
    Define codeset relationships to associate a code set with another code set. For example, create codeset relationships between product fault codes and product labor codes to map the combinations of product defects with the different labor services that can rectify them.

#### See Also

- [Register Products and Assign Warranties Quickly](https://help.salesforce.com/s/articleView?id=ind.mfg_productregistration_parent.htm&release=264.0.0&type=5 "Sales and service representatives swiftly register assets, associate assets with accounts and contacts, and assign asset warranties using the Product Registration prebuilt app. The Product Registration prebuilt app is made up of OmniStudio components, Lightning Web Component bundles, a Lightning Page, and a tab. The prebuilt app can be used in the Salesforce desktop site and in the Salesforce mobile app.")