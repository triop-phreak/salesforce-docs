---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8790fd008de9d41bed80dec44335af58856bf6e8de0ec2e7eceb1f9ce7564c45
title: Reference Product Catalog Model for Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_reference_product_catalog_model_for_mobile_subscriptionmanagement_66048.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_reference_product_catalog_model_for_mobile_subscriptionmanagement_66048.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50aaf04b1ced793931cf369bf87db7bf5b6868fdadf942907686bacfcf65d25b
description: "Multiplay Subscription Management includes a reference product catalog model, which includes the following:"
products:
  - Communications
release: "264"
---
# Reference Product Catalog Model for Multiplay Subscription Management (Managed Package)

Multiplay Subscription Management includes a reference product catalog model, which includes the following:

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

- Products/Offers — The application includes reference products/offers for services such as Mobile, Internet and TV with underlying child products modeled in the product catalog.
    
    MOBILE:
    
    The mobile offers include the following child offers. Some of these are based on an offer specification "Prepaid Plan PS".
    
    - Mobile Services: This offer holds attributes representing various feature services, such as international roaming, voicemail, and so on.
    - Phone Number: Represents the MSISDN associated with the mobile subscription.
    - SIM Card: Represents the SIM associated with the mobile subscription.
    
    The following mobile prepaid offers are currently available as part of the application and can be ordered using the Shop page on the service console:
    
    - SIM Only Plan
    - 25GB Prepaid Plan
    - 50GB Prepaid Plan
    - 75GB Prepaid Plan - based on offer specification and not tracked as subscription.
    
    The following mobile postpaid offers are currently available as part of the application and can be ordered using the guided selling workflow.
    
    - Basic Postpaid Offer
    - 30GB Postpaid Plan
    - 100GB Postpaid Plan
    - 125GB Postpaid Plan - based on offer specification and not tracked as subscription.
    - Unlimited Postpaid Offer
    
    INTERNET:
    
    The reference internet offers are based on an offer specification "Internet PS" which includes the following:
    
    - Internet Plan: Represents the plan which holds the allowed bandwidths.
    - Static IP: Represents Static IP option.
    - Internet Security: Represents Internet security service option.
    - CPE: Represents the customer premise equipment.
    - Installation: Represents the installation service.
    - Configuration Service: Represents the optional configuration service to help customer setup personal devices.
    
    The following internet offers are currently available as part of the application and can be ordered using the CPQ UI:
    
    - Consumer Internet Essential
    - Consumer Internet Premium
    - Consumer Internet Supreme
    
    TV:
    
    The reference TV offers are based on a composite offer specification which includes the following:
    
    - Offer based on TV Pack PS: Offer based on Offer specification representing the plan. For example, 4K HDR TV Pack.
    - Offer based on TV Channel PS: Offer based on Offer specification representing a-la-carte channels. For example, Golf TV Channel.
    - Offer based on TV Equipment PS: Offer based on Offer specification representing TV equipment. For example, HDR STB.
    - TV Installation: Represents the installation service.
    
    The following internet offers are currently available as part of the application and can be ordered using the CPQ UI:
    
    - TV Pro
    - TV Lite
    
    BUNDLES:
    
    - IPhone 12 with 100GB Postpaid Plan
        
        Product Description: iPhone 12 with 100GB monthly postpaid plan + additional 50GB data.
    - Premium Internet + TV Pro + 30GB Mobile Combo
        
        Product Description: Enjoy Premium Internet with our best TV pack and a 30GB monthly postpaid mobile plan.
    - Samsung S10 with 25GB Prepaid Plan
        
        Product Description: Samsung S10 handset with prepaid plan including 25GB data, 500 minutes, and 500 texts.
- Add-On Offers — Customers can opt for add-on offers on top of the prepaid/postpaid offer. Add-on offers are used to enable data, voice, and text balances for a mobile subscription.
    
    ![Product catalog structure of add-on offer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/vpl_add-on-product-structure.png)
- Cash Top-Up Offers — This offer includes sample top-up offers to top up the cash balance.
    
    ![Product catalog structure of the cash top-up offer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/vpl_top-up-cash-structure.jpg)
- Fees — This offer includes the various types of fees used in various workflows. It includes shipping fees, vanity number fees, and replacement fees. Shipping fees are added to an order based on the shipping category requested. Vanity number fees are used in flows that allows customers to select numbers from different categories. Replacement fees are used in the SIM replacement workflow.
    
    ![Product catalog structure of the fees offer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/vpl_fees-product-structure.png)

The following graphic shows a sample customer portfolio based on the reference product catalog model described here:

![Sample customer product catalog with three objects and five offers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/communication_cloud___application_suite__1_.png)

You can enable or disable subscription tracking on products in the product catalog. To understand how assets or subscriptions are used to drive workflows and the impact of enabling or disabling subscription tracking on products, see [Assets and Subscriptions in](https://help.salesforce.com/s/articleView?id=ind.comms_t_assets_and_subscriptions_in_mobile_subscriptionmanagement_66164.htm&release=264.0.0&type=5 "Multiplay Subscription Management lets you enable or disable the use of subscriptions to track assets. Subscription tracking determines whether you use assets or subscriptions to show information and drive workflows. You can enable or disable subscription tracking on products in the product catalog.") Multiplay Subscription Management.