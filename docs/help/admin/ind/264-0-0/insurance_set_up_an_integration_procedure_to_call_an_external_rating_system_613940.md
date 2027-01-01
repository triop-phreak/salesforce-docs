---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a493d3b0e1f15e5538ff186d7f3a16c1891017135e70c79aeaaf21dffbbf317
title: Set Up an Integration Procedure to Call an External Rating System
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_an_integration_procedure_to_call_an_external_rating_system_613940.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_an_integration_procedure_to_call_an_external_rating_system_613940.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d69b587ae3e0bf43040949234e19301a315bb5e620aba93aa0499c84d4de937
description: To use Vlocity Insurance Open Quoting Architecture you need to create an integration procedure that gathers the important information your external policy administration system can use to rate or price the quote. This integration procedure is included in the product and is triggered when a quote with that product included is rerated using the Rate Now button.
products:
  - Insurance
release: "264"
---
# Set Up an Integration Procedure to Call an External Rating System

To use Vlocity Insurance Open Quoting Architecture you need to create an integration procedure that gathers the important information your external policy administration system can use to rate or price the quote. This integration procedure is included in the product and is triggered when a quote with that product included is rerated using the Rate Now button.

Before You Begin

Make sure that your org is set up to call out to the external system’s endpoint by adding the site to the [Remote Site Settings](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts_remote_site_settings.htm).

1. Create an [Integration Procedure](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&language=en_US).
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)
    
    Tip
    
    Make note of the Type/SubType. You need to add this information to the product you create.
2. Use a Remote Action to invoke **InsQuoteService.getQuoteDetail** with the Remote Option Key/Value pair `isForExternal=true` to prepare the Quote JSON to send to the external system.
3. Send the Quote JSON to the external system for the rating in one of these two ways:
    
    - Use a Remote Action to call an Apex class that sends the request to the external system.
    - Use an HTTP Action in the integration Procedure.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
        
        Note
        
        When using an HTTP Action, the result might not include `“error”: “OK”` which `InsQuoteService:createUpdateQuoteFromExternal` or `InsQuoteService:createUpdateQuote` is expecting.
        
        You can manually add this through the Additional Output option of the HTTP Action.
4. Use a Remote Action to invoke InsQuoteService:createUpdateQuoteFromExternal.
    
    This service takes the Input JSON data returned from the external system, and returns the `Quote.Id` of the created or updated quote in the output JSON and the list of errors encountered.
    
    ![Illustrates the Remote Action for InsQuoteService:createUpdateQuoteFromExternal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/remote_action_createupdate.png)
5. Add a Response Action to return the Quote JSON with the pricing updates from the external system to the quoting flow. This is what is used to update the Quote details.
    
    The data returned from the external system must be in this format:
    
    ```json
    1 {
    2  "result": {
    3    "quote": {
    4      // Updated JSON returned
    5    },
    6    "errorCode": "INVOKE-200",
    7    "error": "OK"
    8  }
    9 }
    ```

[Set Up a Product for External Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_a_product_for_external_rating_614013.htm&release=264.0.0&type=5 "External policy administration systems can help you manage your insurance product offerings. Vlocity Insurance Open Quoting Architecture uses a product record in the internal Vlocity Insurance system to link quoting information in the quoting flow to the correct product in your external system.")