---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ccf9ac7110e05c42bdfb8bbf17ddb8ad6d7d0794e0d6ff30550de7a492a445c
title: Set Up a Product for External Rating
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_a_product_for_external_rating_614013.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_a_product_for_external_rating_614013.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fe6b335dd8f8857d9ba85c34681ca1dd43c9574cb2e44a9b8e2dd8e7fd51bd5
description: External policy administration systems can help you manage your insurance product offerings. Vlocity Insurance Open Quoting Architecture uses a product record in the internal Vlocity Insurance system to link quoting information in the quoting flow to the correct product in your external system.
products:
  - Insurance
release: "264"
---
# Set Up a Product for External Rating

External policy administration systems can help you manage your insurance product offerings. Vlocity Insurance Open Quoting Architecture uses a product record in the internal Vlocity Insurance system to link quoting information in the quoting flow to the correct product in your external system.

Each product in your external policy administration systems needs a corresponding product in your Vlocity Insurance org.

A product used with your external rating system must include three things:

1. An External ID: This ID must match the product ID in your external system.
2. A Rating Procedure Type: Set as Integration Procedure.
3. A Rating Procedure Name: Set to the Type and Subtype of the Integration Procedure you created in [Set Up an Integration Procedure to Call an External Rating System](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_an_integration_procedure_to_call_an_external_rating_system_613940.htm&release=264.0.0&type=5 "To use Vlocity Insurance Open Quoting Architecture you need to create an integration procedure that gathers the important information your external policy administration system can use to rate or price the quote. This integration procedure is included in the product and is triggered when a quote with that product included is rerated using the Rate Now button.").
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)
    
    Tip
    
    The input format for this field is: Type\_Subtype.