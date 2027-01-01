---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02939fc32480d20c2769de940546fa94dd1b1dc273f7baf6715eb6f5c81c588b
title: Patch Releases (Platform) Winter '27
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_patch_updates_platform_winter_27.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_patch_updates_platform_winter_27.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 428c2c616731bfecd289bcd0201aa5e8cb35dae6e4d690d918d8f55bda995163
description: This topic provides information on each Winter '27 Patch Release for Industries CPQ product area for the fixes made in Platform.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Patch Releases (Platform) Winter '27

This topic provides information on each Winter '27 Patch Release for Industries CPQ product area for the fixes made in Platform.

## 264.14

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38819e39">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38819e42">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d38819e39 ">During the Standard Cart Checkout API execution, processing a Custom Field Map
              containing a populated DateTime field fails, returning an
              <code>INVOKE-500</code> error (<code>Illegal assignment from String to
                  Datetime</code>).
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38819e42 ">The fix introduces logic to read the source field type metadata from the Custom
              Field Map configuration and correctly convert the raw String into an object for
              DateTime field. This fix is gated by the feature flag
              <code>com.salesforce.industries.cpq.fixCustomFieldMapAccountDatetimeConversion</code>
              and ensures the Checkout API completes successfully.
            </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d38819e39 ">In Standard Cart APIs, deleting an 'Add/Reassign' item generated during a
              Replace Offer leaves behind orphaned OrderItemRelationship__c records. Because the
              Standard Cart backend lacks the cleanup routine present in Classic Cart, the
              relationship row remains pointing to a deleted line, and the source line incorrectly
              retains SubAction__c = Replace. This corrupted cart state causes subsequent
              AddToCart calls to fail with an Internal Server Error.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38819e42 ">
              <p>The Standard Cart deletion path has been updated to achieve parity with Classic
                Cart by introducing an atomic cleanup routine. Executing entirely within the same
                transaction as the line item deletion, the backend now:</p>
              <ul>
                <li>
                  <p><strong>Deletes Orphaned Relationships:</strong> Automatically removes Replacement or
                    Reassignment OrderItemRelationship__c records tied to the deleted line.</p>
                </li>

                <li>
                  <p><strong>Conditionally Resets SubActions:</strong> Clears the SubAction__c field on the
                    related source line, but only if no other relationship rows still reference it
                    (e.g., if a source line has both Replacement and Reassignment children,
                    deleting one will safely leave the source's SubAction intact).</p>
                </li>

                <li>
                  <p>Leaves other relationship types (such as ReliesOn) untouched: Only
                    Replacement/Reassignment rows are cleaned up.</p>
                </li>

                <li>
                  <p><strong>Ensures Data Integrity:</strong> Wraps all steps in a single, all-or-nothing
                    transaction, reverting all changes if any single step fails.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d38819e39 ">In Standard Cart APIs, configuring a Product Relationship (e.g., Relationship
              Type = “Recommends”) with a special character like a plus sign (<code>+</code>)
              in the custom message field causes the cart to register a hard error, which disables
              the ESM checkout and submit buttons. This occurs because the Standard Cart
              <code>GetCartsItems</code> API fails to encode the message prior to storage.
              When the <code>GetCarts</code> API later attempts to decode the payload, the
              <code>+</code> character is stripped (interpreted as a space). This string
              mutation prevents the backend logic from recognizing the “Recommends” relationship
              type, causing it to fall through to a default <code>else</code> block that
              incorrectly classifies the non-blocking Warning as a blocking Error.
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38819e42 ">Update the Standard Cart API backend (specifically within
              <code>CartItemServiceImpl</code>) to mirror Classic Cart behavior by properly
              encoding the rule message text before storing it. This ensures that when the
              <code>GetCarts</code> API subsequently decodes the payload, special characters
              like <code>+</code> are perfectly preserved. Preserving the exact string allows
              the rule engine to correctly match the relationship type and classify “Recommends”
              messages as Warnings, leaving the cart’s checkout buttons enabled.
            </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d38819e39 ">During Replace Offer operations in the Standard Cart APIs, a child product that
              the user had already disconnected could be incorrectly cloned into the target offer
              with a positive quantity. If the target offer disallowed that product, for example,
              by enforcing a maximum quantity of 0, the API would return a blocking cardinality
              error, preventing an otherwise valid replacement.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38819e42 ">Updated the Replace Offer processing logic to exclude disconnected source items
              when cloning child products into the target offer. This prevents disconnected
              products from being reintroduced and avoids the resulting erroneous cardinality
              failures, while retaining existing cardinality validation for active items.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d38819e39 ">
              <p>In Standard CPQ and Digital Commerce, compiling promotions can silently save
                broken compiledPromotionData. Some line items end up with only quantity, action,
                provisioningstatus, and currencypaymentmode, with no product or offer data. No
                error is logged.</p>
              <p style="margin-bottom:0;">This happens when a product's offer data is in the database but not in the scale
                cache. Because the snapshot info is found in the cache, compilation assumes the
                data is cached and never reads it from the database (CachedAPIResponse__c). It
                then builds the promotion from empty data.</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38819e42 ">The fix is to update <code>CompiledDataCachingServiceImpl</code> so that if
              a product’s offer data isn’t in the cache, the compile now always reads it from
              <code>CachedAPIResponse__c</code>, even when the snapshot info was found in
              the cache. Promotions now compile with the full product and offer data.
            </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d38819e39 ">
              <p>In Standard CPQ, removing a promotion from only some line items of a bundle
                (partial promotion deletion, gated behind SUPPORT_PARTIAL_PROMO_DELETION) failed in
                two ways:</p>
              <ul>
                <li><strong>API error:</strong> The delete call failed with MALFORMED_ID (Quote Item: id
                  value of incorrect type) when several line items in the bundle were involved.
                  For example, it failed for 1 root and 4 children out of a 1-root, 6-child
                  bundle, but succeeded for 1 root and 1 child. After the promotion was removed,
                  price adjustments were recalculated and saved using the cart's internal
                  reference ID for the line item instead of the actual record ID, causing the
                  insert to fail.</li>

                <li><strong>Other line items lost their discounts:</strong> Removing the promotion from one
                  child line item also deleted that promotion's price adjustments on other
                  children in the same bundle. The delete operation loaded promotion links only
                  for the selected line items, so repricing treated the remaining children as no
                  longer having the promotion and deleted their adjustments.</li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38819e42 ">
              <ul>
                <li>On the partial-delete path only, <code>DeleteAppliedPromotionAction</code>
                  now replaces the internal reference IDs with real record IDs before saving the
                  price adjustments, so the <code>MALFORMED_ID</code> error no longer
                  occurs.</li>

                <li>The delete now loads the promotion links for every line item in the affected
                  bundles, not just the selected ones. It then removes in memory only the links
                  for the selected line items, so re-pricing drops the promotion from just those
                  items and the other children keep their adjustments.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## 264.7

 
| Issue | Description |
| --- | --- |
| When you call `DeleteCartItems` in the Standard Cart APIs on a Supplemental Order item (Action=Add, Supplemental Action=No Change), the record is deleted outright. The Classic APIs behave differently: they keep the item and set its `SupplementalAction__c` to "Cancel". A second problem appears when a 15-digit OrderItem ID is passed. The Standard Cart API throws a "No Line Item exists" exception, because it compares the input strictly against the 18-digit ID format. | `CartDeleteService` in the Standard Cart API now includes the missing cancellation handling, similar to `handleCancelScenario` in Classic. Deleting a supplemental order item now updates its supplemental action to "Cancel" instead of hard-deleting it. The ID validation was also changed so a 15-digit input ID matches the 18-digit ID queried from Salesforce. |
| A formatting discrepancy exists when passing Date/DateTime values via the `fieldsToUpdate` parameter in the `PostCartsItems` API. Standard Cart APIs successfully accept the standard ISO format (`yyyy-MM-dd`), but Classic APIs fail with an “Invalid Date” error because their backend Apex classes strictly parse dates based on the running user’s locale settings. This forces implementations to maintain disparate date-formatting logic depending on which API engine is used. | Introduce a new opt-in CPQ Configuration Setup feature flag (`UseLocaleDateFormatForFieldsToUpdate`) that enables locale-based parsing for Date and DateTime fields supplied via `fieldsToUpdate` in the Standard Cart API. When enabled, the API parses date values based strictly on the active user’s locale and timezone (aligning with Classic API behavior). When disabled, it safely preserves the default ISO-only parsing, ensuring backward compatibility for existing integrations. |

## 264.5

 
| Issue | Description |
| --- | --- |
| During Replace Offer (Change of Plan), the system does not populate the `SubAction__c` field with Reassign on parent and intermediate line items such as Additional Internet Services. The system correctly assigns only leaf-level items and does not create an OrderItemRelationship for the affected items. | The fix corrects the hierarchy processing so that all applicable items are updated with the correct `SubAction__c` field status. |
| Before replacing an offer, the system could treat explicitly disconnected products as Active, reassign them to the new offer, and incorrectly include them in cardinality calculations, resulting in a false cardinality violation message. | Preserves disconnected items during reconciliation so they remain excluded from reassignment and cardinality calculation. |
| In the MACD Cart, the system was marking newly added draft items `Action = Add`) as Disconnected instead of hard deleting them. | The fix removes draft items correctly, while existing items continue to follow the standard disconnect process. |
| Replace Offer could create relationship records that were not relevant to ReliesOn attribute propagation. These records could contain empty identifiers and cause `priceCart` to fail. | Empty identifiers are now handled safely, and error messages identify the correct object when a query fails. |
| When two sibling items under the same parent are auto-removed in a single Standard AddToCart call, the cart UI reflects only one of the two removals. This is caused by a response-parity issue in the `itemdeleted` action node. Standard Cart emits one `itemdeleted` record per auto-removed child and stamps every child slot with the full set of `deletedItemIds`. Classic Cart emits one record per surviving parent carrying all removed subtrees and stamps each slot with only its own `deletedItemIds`. This difference in response shape causes the UI to miss one of the two sibling removals. | Align the Standard AddToCart item deleted response with Classic Cart behavior. Auto-removed siblings are grouped into one record per surviving parent, and each slot is stamped with only its own deletedItemIds. |