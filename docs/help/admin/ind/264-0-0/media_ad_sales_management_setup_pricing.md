---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4347e799f65ff45c25cb784a6db52525a769cdf787313c40b093ac6f71f87038
title: Pricing Procedures for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ebc3615c1f8976e6605a6ba612eba7fc09f160d81d07161837f4c22e5e768d8
description: Advertising Sales Management provides a default pricing procedure to calculate the prices of ad placements in media plans and orders. Admins must update the make a copy of the default pricing procedure and associate it with the context definition that's created by extending the standard MediaPlanTransactionContext context definition. Along with the procedure for product pricing, the admin must also configure the pricing produce that's used to display product prices when media planners and sales reps select products to add to a media plan or media proposal.
products:
  - Media
release: "264"
---
# Pricing Procedures for Advertising Sales Management

Advertising Sales Management provides a default pricing procedure to calculate the prices of ad placements in media plans and orders. Admins must update the make a copy of the default pricing procedure and associate it with the context definition that's created by extending the standard MediaPlanTransactionContext context definition. Along with the procedure for product pricing, the admin must also configure the pricing produce that's used to display product prices when media planners and sales reps select products to add to a media plan or media proposal.

- **[Configure Pricing Procedures for Ad Sales Business](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_pricing_configure.htm&release=264.0.0&type=5)**  
    Create a pricing procedure using the Advertising Sales Management: Default Ad Placement Pricing Procedure expression set template to make sure that the prices for ad placements and services added to a media plan are automatically calculated based on pricing strategies unique to ad sales. Also, configure the Product Discovery Pricing Procedure template to ensure that media planners and sales reps are able to view the prices of ad products and services when they add them to media proposals and media plans.
- **[Select Pricing Procedures for Salesforce Pricing and Product Discovery](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_pricing_selection.htm&release=264.0.0&type=5)**  
    After admins activate the pricing procedures that calculate ad placement and service prices in media plans and orders, and list product prices during product selection in a media plans and media proposals, admins must select the pricing procedures as the ones to use in Salesforce Pricing and Product Discovery.
- **[Configure a Procedure Plan for Media Plan Pricing](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_config_procedure_plans.htm&release=264.0.0&type=5)**  
    To apply custom pricing logic and automate record updates in Media Cloud, create a procedure plan. Incorporate Pre-Apex and Post-Apex hooks alongside your core pricing procedures to apply targeted discounts and fees smoothly. Use this automated workflow to eliminate manual data entry and ensure accurate, consistent pricing execution across your media plans.
- **[Configure Pricing for Linear Media](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_linear_media_pricing_learn.htm&release=264.0.0&type=5)**  
    Configure pricing to calculate prices for linear media products. Determine pricing by using customer-defined rate cards or the default price book entries based on ad spaces, creative sizes, and run-times. The pricing process involves identifying prices for individual spots and aggregating them to the line item level. If a product isn't set to use a rate card, the system automatically uses the price from the price book entry for the product.