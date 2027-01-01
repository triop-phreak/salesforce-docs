---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69a21ea70d1e78908362c7e0e4f72e6f93599d91f8f5f927160708ad12cfaf5c
title: Insurance Open Quoting Architecture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_vlocity_insurance_open_quoting_architecture_613818.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_open_quoting_architecture_613818.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58b6960ebc3fe83d6c823cf6097f9a2edaaedf91cf8cf11b9cffc61e76e9f299
description: Use Insurance Open Quoting Architecture to seamlessly link your quoting processes with your external policy administration system.
products:
  - Insurance
release: "264"
---
# Insurance Open Quoting Architecture

Use Insurance Open Quoting Architecture to seamlessly link your quoting processes with your external policy administration system.

Insurance comes with a product management system built right in. However, if you prefer using an external policy administration system, the Insurance Open Quoting Architecture can support that. So you choose what works best for you. Either way, Insurance can help.

Curious how the magic of Insurance Open Quoting Architecture works? Let's find out!

## Insurance Open Quoting Architecture Flow

Use the Insurance Open Quoting Architecture to fulfill your quoting needs in two ways:

- Initiate a quote from the external policy administration system.
    
    ![Illustrates the quoting flow process when it is initiated from the external system.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/h/help_flowchart1_insuranceopenquoting_051822v2_zh.png)
    
    1. Create a quote in the external policy administration system.
    2. The external system calls an Integration Procedure with `InsQuoteService:createUpdateQuoteFromExternal`.
    3. `InsQuoteService:createUpdateQuoteFromExternal` uses the returned JSON to update the quote record.
- Initiate the quote in Salesforce from the Quote LWC.
    
    ![Illustrates the quoting flow process when it is initiated from the Salesforce UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/h/help_flowchart2_insuranceopenquoting_051822_zh.png)
    
    1. Create a quote in your Salesforce org from the Quote LWC.
    2. Configure the quote by adding products and coverages.
    3. Click the **Rate Now** button.
    4. The Integration Procedure generates the simplified JSON from `InsQuoteService:getQuoteDetail`.
    5. The HTTP Action sends the simplified JSON to the external system.
    6. The external system returns pricing JSON updates.
    7. `InsQuoteService:createUpdateQuoteFromExternal` uses the returned JSON to update the quote record.
    8. The Quote LWC updates with the information returned from the external system via the Integration Procedure.

## Quoting Services

Insurance Open Quoting Architecture uses services to compile and interpret external policy administration data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274129e183">
              <p style="margin-bottom:0;">InsQuoteService:getQuoteDetail</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274129e189">
              <p style="margin-bottom:0;">InsQuoteService:createUpdateQuoteFromExternal</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274129e195">
              <p style="margin-bottom:0;">InsQuoteService:createUpdateQuote</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="InsQuoteService:getQuoteDetail" class="slds-cell-wrap" style="vertical-align:top;" headers="d274129e183 ">
              <p style="margin-bottom:0;" id="insurance_vlocity_insurance_open_quoting_architecture_613818__uuid-71ec3934-67c8-a25e-2351-b3407c14015d_para-idm1883300621679030"><a name="insurance_vlocity_insurance_open_quoting_architecture_613818__uuid-71ec3934-67c8-a25e-2351-b3407c14015d_para-idm1883300621679030"><!-- --></a>Use this service to gather the important details about a quote that the
                external policy administration system uses to rate the quote.</p>
            </td>

            <td data-label="InsQuoteService:createUpdateQuoteFromExternal" class="slds-cell-wrap" style="vertical-align:top;" headers="d274129e189 ">
              <p id="insurance_vlocity_insurance_open_quoting_architecture_613818__uuid-71ec3934-67c8-a25e-2351-b3407c14015d_para-idm1883300621722532"><a name="insurance_vlocity_insurance_open_quoting_architecture_613818__uuid-71ec3934-67c8-a25e-2351-b3407c14015d_para-idm1883300621722532"><!-- --></a>Use this service&nbsp;to create a quote or update an existing quote with new
                information through an inbound API call from an external policy administration
                system using a simplified JSON structure.</p>
              <p style="margin-bottom:0;" id="insurance_vlocity_insurance_open_quoting_architecture_613818__uuid-71ec3934-67c8-a25e-2351-b3407c14015d_para-idm1883300621748146"><a name="insurance_vlocity_insurance_open_quoting_architecture_613818__uuid-71ec3934-67c8-a25e-2351-b3407c14015d_para-idm1883300621748146"><!-- --></a>For external rating
                <code>InsQuoteService:createUpdateQuoteFromExternal</code> uses a simple
                Quote JSON structure. This structure is based on the original output returned
                by the <code>InsQuoteService:getQuoteDetail </code>service but includes fewer
                fields and altered node names.
              </p>
            </td>

            <td data-label="InsQuoteService:createUpdateQuote" class="slds-cell-wrap" style="vertical-align:top;" headers="d274129e195 ">
              <p style="margin-bottom:0;" id="insurance_vlocity_insurance_open_quoting_architecture_613818__uuid-71ec3934-67c8-a25e-2351-b3407c14015d_para-idm1883300621790322"><a name="insurance_vlocity_insurance_open_quoting_architecture_613818__uuid-71ec3934-67c8-a25e-2351-b3407c14015d_para-idm1883300621790322"><!-- --></a>Use&nbsp;this service&nbsp;if you aren’t using the simplified JSON.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

To get the simplified JSON structure that the external system must map to, set these parameters in the `InsQuoteService:getQuoteDetail` service:

Remote Option: `isForExternal` = `true`

Input: `action` = `submit` or `reprice`

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip

The Quote structure returned by the external policy administration service must be the same as the structure expected by `InsQuoteService:createUpdateQuoteFromExternal` or `InsQuoteService:createUpdateQuote`.

Want to see some examples of the simplified JSON generated by these services? Read [Vlocity Insurance Open Quoting Architecture Simplified JSON](https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_open_quoting_architecture_simplifiedjson_614043.htm&release=264.0.0&type=5 "You can use simplified Vlocity Insurance quote JSON optimized for easy mapping with external policy administration systems.").

## External Rating and Pricing Setup Workflow

If you decided to initiate the quoting flow from Salesforce, there’s some setup you need to do to get Insurance Open Quoting Architecture up and running in your org.

1. [Set Up an Integration Procedure to Call an External Rating System](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_an_integration_procedure_to_call_an_external_rating_system_613940.htm&release=264.0.0&type=5 "To use Vlocity Insurance Open Quoting Architecture you need to create an integration procedure that gathers the important information your external policy administration system can use to rate or price the quote. This integration procedure is included in the product and is triggered when a quote with that product included is rerated using the Rate Now button.")
2. [Set Up a Product for External Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_a_product_for_external_rating_614013.htm&release=264.0.0&type=5 "External policy administration systems can help you manage your insurance product offerings. Vlocity Insurance Open Quoting Architecture uses a product record in the internal Vlocity Insurance system to link quoting information in the quoting flow to the correct product in your external system.")

- **[Set Up an Integration Procedure to Call an External Rating System](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_an_integration_procedure_to_call_an_external_rating_system_613940.htm&release=264.0.0&type=5)**  
    To use Vlocity Insurance Open Quoting Architecture you need to create an integration procedure that gathers the important information your external policy administration system can use to rate or price the quote. This integration procedure is included in the product and is triggered when a quote with that product included is rerated using the Rate Now button.
- **[Set Up a Product for External Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_a_product_for_external_rating_614013.htm&release=264.0.0&type=5)**  
    External policy administration systems can help you manage your insurance product offerings. Vlocity Insurance Open Quoting Architecture uses a product record in the internal Vlocity Insurance system to link quoting information in the quoting flow to the correct product in your external system.
- **[Vlocity Insurance Open Quoting Architecture Simplified JSON](https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_open_quoting_architecture_simplifiedjson_614043.htm&release=264.0.0&type=5)**  
    You can use simplified Vlocity Insurance quote JSON optimized for easy mapping with external policy administration systems.