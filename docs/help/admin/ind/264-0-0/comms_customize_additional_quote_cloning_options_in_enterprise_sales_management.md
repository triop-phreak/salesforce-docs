---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f840e9831267a7ae04bc727e7f3e02f07a901acb3c1af2eaa43a245a00598dfe
title: Customize Additional Quote Cloning Options in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_customize_additional_quote_cloning_options_in_enterprise_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_customize_additional_quote_cloning_options_in_enterprise_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d6d068058cf13d215de93544f68a0b2f878cc293a401a0b431995cd4583f5e7
description: Customize quote cloning options to suit your business needs by configuring the required related objects.
products:
  - Communications
release: "264"
---
# Customize Additional Quote Cloning Options in Enterprise Sales Management (Managed Package)

Customize quote cloning options to suit your business needs by configuring the required related objects.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

When your sales representative clones a quote, the quote line items are cloned by default because Quote and QuoteLineItem are configured as the default objects to clone. The out-of-the-box configuration also contains related objects to clone additional options, including quote members, quote groups, product relationships, promotions, and discounts. If you don't want to use these out-of-the-box additional options, you can customize them to suit your business needs by configuring the required related objects.

- **[Configure Related Objects to Customize Additional Quote Cloning Options](https://help.salesforce.com/s/articleView?id=ind.comms_customize_additional_quote_cloning_options_in_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    Customize the additional quote cloning options to suit your business needs by configuring the required related objects.
- **[Configure Related Objects to Customize Quote Versioning Options](https://help.salesforce.com/s/articleView?id=ind.comms_customize_additional_quote_cloning_options_in_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    To use the cloning and versioning features for a quote in Enterprise Sales Management, update the session variable in b2bSampleAppCard.

## Configure Related Objects to Customize Additional Quote Cloning Options

Customize the additional quote cloning options to suit your business needs by configuring the required related objects.

1. In the App Launcher, find and select **Vlocity Cards**.
2. Find and clone the b2bSampleAppCard Vlocity card.
    
    The b2bSampleApp card shows changes that you make to your Enterprise Sales Management UI by modifying LWCs (Lightning Web components). In the b2bSampleApp card, the Layout Session Variables section contains the session variables used for passing input to the LWCs for fetching data or for table column configuration.
3. In the clone, find the b2bQuoteCloneConfig session variable.
4. Click **Edit JSON** to view the layout JSON.
    
    All sObject and field names are shown with namespace.
5. Configure the related objects as needed.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108867e150">JSON Node </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108867e153">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d108867e150 ">
                      <code>defaultObjectsToClone</code>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d108867e153 ">The list of sObjects that are cloned by default, with or without additional quote cloning options selected.</td>

                  </tr>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d108867e150 ">
                      <code>cloningOptions</code>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d108867e153 ">
                      <p>The additional quote cloning options that appear in the UI.</p>
                      <ul>
                        <li>
                          <p><code>customLabelName</code> stores the UI label of the quote cloning option.</p>
                        </li>
                        <li>
                          <p><code>objectsToClone</code> stores the related objects to clone if the user selects a particular quote cloning option.
                            When cloning an object, all its associated records are cloned.</p>
                        </li>
                      </ul>
                      <p>For example, an out-of-the-box option is to clone quote members and quote groups.
                      </p>
                      <ul>
                        <li>
                          <p>The custom label “Clone members and groups” conveys this information to the user. </p>
                        </li>
                        <li>
                          <p>When a user selects this option, the <code>QuoteGroup</code> and <code>QuoteMember</code> objects are cloned.</p>
                        </li>
                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d108867e150 ">
                      <code>objectDetailsInSortedOrder</code>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d108867e153 ">
                      <p>A JSON list that contains the required object details in a sorted order. If the fields of sObject A depend on the fields of sObject B, clone sObject B records first, followed by sObject A records.</p>
                      <p>For example, if the JSON list contains <code>Quote</code> sObject details, followed by <code>QuoteGroup</code> sObject details, then Quote records are cloned first.</p>
                      <ul>
                        <li>
                          <p><code>objectName</code> stores the name of the object to clone.</p>
                        </li>
                        <li>
                          <p><code>className</code> stores the name of the clone implementation.</p>
                        </li>
                        <li>
                          <p><code>filterFieldName</code> stores the field of the sObject that determines which records are cloned. Only those sObject records whose specified filter field values match any already cloned <code>filterOnObject</code> record IDs are cloned. For example, if <code>QuoteId</code> is the filter field for <code>QuoteMember</code>, with <code>Quote</code> as the <code>filterOnObject</code>, all quote members whose <code>QuoteId</code> field values match any <code>Quote</code> record IDs are cloned.</p>
                        </li>
                        <li>
                          <p><code>filterOnObject</code> stores the sObject whose record IDs are used to perform the filter operation.</p>
                        </li>
                        <li>
                          <p><code>dependentFields</code> stores the fields that need to be dissociated from the source quote and reassociated with the new quote clone.</p>
                        </li>
                      </ul>
                    </td>

                  </tr>
                </tbody>
              </table>
6. Save your changes, and then activate the card.

See Also:

[Cloning a Card Layout](https://help.salesforce.com/s/articleView?id=xcloud.os_cloning_a_card_layout.htm&type=5&language=en_US)

[Create an Enterprise Quote (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_an_enterprise_quote_55685.htm&release=264.0.0&type=5 "To create an enterprise quote for an account in Enterprise Sales Management, start by going to an account.")

## Configure Related Objects to Customize Quote Versioning Options

To use the cloning and versioning features for a quote in Enterprise Sales Management, update the session variable in b2bSampleAppCard.

1. From the App Launcher, find and select **Vlocity Cads**.
2. In the Layouts and Cards section, click **b2bSampleAppCard**.
3. Add a session variable b2bQuoteVersionConfig and enter this value:
    
    ```json
    {"defaultObjectsToClone":[{"name":"Quote"},{"name":"QuoteLineItem"}],"cloningOptions":[{"customLabelName":"CMEXQuoteCloneMemberAndGroup","isSelected":true,"objectsToClone":[{"name":"vlocity_srndev__QuoteGroup__c"},{"name":"vlocity_srndev__QuoteMember__c"}]},{"customLabelName":"CMEXQuoteCloneProductRelationship","isSelected":true,"objectsToClone":[{"name":"vlocity_srndev__QuoteLineItemRelationship__c"}]},{"customLabelName":"CMEXQuoteClonePricing","isSelected":true,"objectsToClone":[{"name":"vlocity_srndev__QuoteDiscount__c"},{"name":"vlocity_srndev__QuoteDiscountPricing__c"},{"name":"vlocity_srndev__QuoteDiscountItem__c"},{"name":"vlocity_srndev__QuoteAppliedPromotion__c"},{"name":"vlocity_srndev__QuotePricingAdjustment__c"},{"name":"vlocity_srndev__QuoteLineItemPricingAdjustment__c"},{"name":"vlocity_srndev__QuoteAppliedPromotionItem__c"}]}],"objectDetailsInSortedOrder":[{"objectName":"Quote","className":"B2BCmexCloneImpl","filterFieldName":"Id","filterOnObject":"Quote","dependentFields":["Name"]},{"objectName":"vlocity_srndev__QuoteGroup__c","className":"B2BCmexCloneImpl","filterFieldName":"vlocity_srndev__QuoteId__c","filterOnObject":"Quote","dependentFields":["vlocity_srndev__QuoteId__c"]},{"objectName":"vlocity_srndev__QuoteMember__c","className":"B2BCmexCloneImpl","filterFieldName":"vlocity_srndev__QuoteId__c","filterOnObject":"Quote","dependentFields":["vlocity_srndev__QuoteId__c","vlocity_srndev__QuoteGroupId__c"]},{"objectName":"QuoteLineItem","className":"B2BCmexQuoteLineItemCloneImpl","filterFieldName":"QuoteId","filterOnObject":"Quote","dependentFields":["QuoteId","vlocity_srndev__QuoteGroupId__c","vlocity_srndev__QuoteMemberId__c"],"orderBy":"vlocity_srndev__LineNumber__c"},{"objectName":"vlocity_srndev__QuoteLineItemRelationship__c","className":"B2BCmexCloneImpl","filterFieldName":"vlocity_srndev__QuoteId__c","filterOnObject":"Quote","dependentFields":["vlocity_srndev__QuoteId__c","vlocity_srndev__QuoteLineItemId__c","vlocity_srndev__RelatedQuoteLineItemId__c","vlocity_srndev__RelatedAssetReferenceId__c"]},{"objectName":"vlocity_srndev__QuoteDiscount__c","className":"B2BCmexCloneImpl","filterFieldName":"vlocity_srndev__QuoteId__c","filterOnObject":"Quote","dependentFields":["vlocity_srndev__QuoteId__c"]},{"objectName":"vlocity_srndev__QuoteDiscountPricing__c","className":"B2BCmexCloneImpl","filterFieldName":"vlocity_srndev__QuoteDiscountId__c","filterOnObject":"vlocity_srndev__QuoteDiscount__c","dependentFields":["vlocity_srndev__QuoteDiscountId__c"]},{"objectName":"vlocity_srndev__QuoteDiscountItem__c","className":"B2BCmexCloneImpl","filterFieldName":"vlocity_srndev__QuoteDiscountId__c","filterOnObject":"vlocity_srndev__QuoteDiscount__c","dependentFields":["vlocity_srndev__QuoteDiscountId__c"]},{"objectName":"vlocity_srndev__QuoteAppliedPromotion__c","className":"B2BCmexCloneImpl","filterFieldName":"vlocity_srndev__QuoteId__c","filterOnObject":"Quote","dependentFields":["vlocity_srndev__QuoteId__c","vlocity_srndev__QuoteDiscountId__c","vlocity_srndev__QuoteLineItemId__c"]},{"objectName":"vlocity_srndev__QuotePricingAdjustment__c","className":"B2BCmexCloneImpl","filterFieldName":"vlocity_srndev__QuoteId__c","filterOnObject":"Quote","dependentFields":["vlocity_srndev__QuoteId__c","vlocity_srndev__QuoteItemId__c","vlocity_srndev__QuoteAppliedPromotionId__c"]},{"objectName":"vlocity_srndev__QuoteAppliedPromotionItem__c","className":"B2BCmexCloneImpl","filterFieldName":"vlocity_srndev__QuoteAppliedPromotionId__c","filterOnObject":"vlocity_srndev__QuoteAppliedPromotion__c","dependentFields":["vlocity_srndev__QuoteAppliedPromotionId__c","vlocity_srndev__QuoteLineItemId__c"]}]}
    ```
4. Configure the related objects as needed.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108867e386">JSON Node </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108867e389">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d108867e386 ">
                      <code>defaultObjectsToClone</code>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d108867e389 ">The list of sObjects that are cloned by default, with or without additional quote cloning options selected.</td>

                  </tr>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d108867e386 ">
                      <code>cloningOptions</code>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d108867e389 ">
                      <p>The additional quote cloning options that appear in the UI.</p>
                      <ul>
                        <li>
                          <p><code>customLabelName</code> stores the UI label of the quote cloning option.</p>
                        </li>
                        <li>
                          <p><code>objectsToClone</code> stores the related objects to clone if the user selects a particular quote cloning option.
                            When cloning an object, all its associated records are cloned.</p>
                        </li>
                      </ul>
                      <p>For example, an out-of-the-box option is to clone quote members and quote groups.</p>
                      <ul>
                        <li>
                          <p>The custom label "Clone members and groups" conveys this information to the user. </p>
                        </li>
                        <li>
                          <p>When a user selects this option, the <code>QuoteGroup</code> and <code>QuoteMember</code> objects are cloned.</p>
                        </li>
                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d108867e386 ">
                      <code>objectDetailsInSortedOrder</code>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d108867e389 ">
                      <p>A JSON list that contains the required object details in a sorted order. If the fields of sObject A depend on the fields of sObject B, clone sObject B records first, followed by sObject A records.</p>
                      <p>For example, if the JSON list contains <code>Quote</code> sObject details, followed by <code>QuoteGroup</code> sObject details, then Quote records are cloned first.</p>
                      <ul>
                        <li>
                          <p><code>objectName</code> stores the name of the object to clone.</p>
                        </li>
                        <li>
                          <p><code>className</code> stores the name of the clone implementation.</p>
                        </li>
                        <li>
                          <p><code>filterFieldName</code> stores the field of the sObject that determines which records are cloned. Only those sObject records whose specified filter field values match any already cloned <code>filterOnObject</code> record IDs are cloned. For example, if <code>QuoteId</code> is the filter field for <code>QuoteMember</code>, with <code>Quote</code> as the <code>filterOnObject</code>, all quote members whose <code>QuoteId</code> field values match any <code>Quote</code> record IDs are cloned.</p>
                        </li>
                        <li>
                          <p><code>filterOnObject</code> stores the sObject whose record IDs are used to perform the filter operation.</p>
                        </li>
                        <li>
                          <p><code>dependentFields</code> stores the fields that need to be dissociated from the source quote and reassociated with the new quote clone.</p>
                        </li>
                      </ul>
                    </td>

                  </tr>
                </tbody>
              </table>
5. Save the changes.