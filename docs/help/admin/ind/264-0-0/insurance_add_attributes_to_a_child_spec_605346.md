---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ff6a66326bf1f60d4ab5286c7952581568295f0b7a7074f8368993b3a014fee
title: Add Attributes to a Child Spec
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_attributes_to_a_child_spec_605346.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_attributes_to_a_child_spec_605346.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1ea6796bc5843fb1d0fac2d1a15e53836472096d4bbd253b7791c1a9de2b4a6
description: Most child specs include at least one attribute. When you add attributes to a child spec, you also configure them with controls and values.
products:
  - Insurance
release: "264"
---
# Add Attributes to a Child Spec

Most child specs include at least one attribute. When you add attributes to a child spec, you also configure them with controls and values.

1. On the **Attributes** tab, click **New**.
2. Choose the attribute category your attribute is in.
3. Choose the attribute.
4. (Optional) Edit the **Attribute Name**. This description isn't picked up by the services, added to any JSONs, or shown to users.
5. (Optional) Change the **Name** if you want it to display differently in the UI for this child spec.
    
    As a best practice, use a unique, descriptive Name value for each power attribute, especially if multiple power attributes can apply to the same Claim, Claim Coverage, or Policy. For example, use names like “Collision Deductible” and “Comprehensive Deductible” instead of something generic like “Deductible.” The more descriptive names improve usability for users reviewing a claim with both deductibles, and they help ensure accurate information in the Policy Terms Standing panel.
6. Configure the attribute.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90063e94">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90063e100">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d90063e94 ">
                  <p style="margin-bottom:0;">Is Hidden </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90063e100 ">
                  <p>Select this option to hide this attribute from users. </p>
                  <p style="margin-bottom:0;">Hidden attributes aren't shown to customers at all but may be included in rating. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d90063e94 ">
                  <p style="margin-bottom:0;">Is Configurable</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90063e100 ">
                  <p>Leave this cleared to define this attribute with a blank value or a preset value that users can't change. See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_add_a_fixed_value_to_an_attribute_on_a_child_spec_605402.htm&amp;release=264.0.0&amp;type=5" title="A fixed attribute value is a blank value or a preset value that users can't change.">Add a Fixed Value to an Attribute on a Child Spec</a>. </p>
                  <p style="margin-bottom:0;">Select this option to give users the flexibility to enter or select a value for this attribute. See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442.htm&amp;release=264.0.0&amp;type=5" title="A configurable attribute value gives users the flexibility to enter or select a value.">Add a Configurable Value to an Attribute on a Child Spec</a>. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d90063e94 ">
                  <p style="margin-bottom:0;">Rating</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90063e100 ">
                  <p style="margin-bottom:0;">Select this option to have Vlocity use this attribute's value to rate the product this child spec is attached to. Follow the instructions in <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_mapping_ratings_to_product_spec_610341.htm&amp;release=264.0.0&amp;type=5" title="After you configure rating procedures, map ratings to your product specs. Complete this task for all your product specs, including insured item specs, insured party specs, and root product specs. OmniScripts and other components use services that read the mappings and formulas, and then return premium prices to your users.">Mapping Ratings to Product Specs</a> to map your rating information correctly. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d90063e94 ">
                  <p style="margin-bottom:0;">Tax and Fee Rating Attribute</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90063e100 ">
                  <p style="margin-bottom:0;">Select this option to use this attribute's value to rate a tax or fee for either this child spec or for the root product this child spec is attached to.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d90063e94 ">Required</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90063e100 ">
                  <p>Select this option to make the attribute required for the claim involved injury and claim damaged property specs.</p>
                  <p>This configuration on the claim product model is enforced at runtime when claim item records are displayed on the participant card claim item page.</p>
                  <p>To use this field, make sure you have the latest Insurance Product Model Cards DataPack. In the Vlocity Installation Assistant, within the Install Vlocity Cards DataPacks (Vlocity Installation and Upgrade) steps, complete the Install Insurance Product Model Cards DataPack (Vlocity Installation and Upgrade) step. </p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This field is available only for ClaimPropertySpec and ClaimInjurySpec product record types.</div>
                    </div>
                  </div>
                </td>

              </tr>
            </tbody>
          </table>

- **[Add a Fixed Value to an Attribute on a Child Spec](https://help.salesforce.com/s/articleView?id=ind.insurance_add_a_fixed_value_to_an_attribute_on_a_child_spec_605402.htm&release=264.0.0&type=5)**  
    A fixed attribute value is a blank value or a preset value that users can't change.
- **[Add a Configurable Value to an Attribute on a Child Spec](https://help.salesforce.com/s/articleView?id=ind.insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442.htm&release=264.0.0&type=5)**  
    A configurable attribute value gives users the flexibility to enter or select a value.