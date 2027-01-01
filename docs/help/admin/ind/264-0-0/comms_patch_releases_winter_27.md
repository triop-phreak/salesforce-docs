---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c747b1794466723c805814ac6ea010b03d32a251898609db266320bdab20407
title: Patch Releases Winter '27
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_patch_releases_winter_27.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_patch_releases_winter_27.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcfca21bbfe291a254cae94f14c0a938553d16ec4c016d5c04a219b8d57b2bad
description: Information on each Winter '27 patch release for the Communications, Media, and Energy & Utilities managed package. Periodically, we add patch releases for Winter '27. Check back here for information.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Patch Releases Winter '27

Information on each Winter '27 patch release for the Communications, Media, and Energy & Utilities managed package. Periodically, we add patch releases for Winter '27. Check back here for information.

For package download links, see [Communications, Media, and Energy & Utilities Patch Links](https://help.salesforce.com/s/articleView?id=ind.comms__salesforce_industries_communications__media__and_energy_package_links.htm&language=en_US).

For Omnistudio patch notes, see [Omnistudio Releases](https://help.salesforce.com/s/articleView?id=000394906&type=1&language=en_US).

If you’re looking for installation links for previous versions, contact Salesforce Customer Support for help.

## CME 264-Patch-14

This patch contains fixes to Communications, Media, and Energy & Utilities (CME), and Industries CPQ to ensure features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206281e64">Product Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206281e67">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206281e70">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e64 ">Industries CPQ</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e67 ">On a change order (MACD), the repricing API could apply the same promotion discount
              twice to newly-added items when the promoted product belonged to multiple bundles. Each item
              now receives only the discount for its own bundle.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e70 ">The code now checks the offer context and applies only the adjustment for that offer,
              preventing duplicate adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e64 ">Industries CPQ</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e67 ">When the OmniStudio setting RollbackIPChanges is set to true in Setup → Omni
              Interaction Configuration, all Integration Procedures run on the legacy OmniStudio engine.
              The legacy engine passes a list of IDs to Apex in a format that the
              CPQ_GetAssetsFromGroupCart Integration Procedure’s UniqueIdUtil step cannot read, causing
              the Create Line Items step to fail with Invalid conversion from runtime type List&lt;ANY&gt; to
              List&lt;Id&gt;. This affects all bulk cart operations, including bulk replace, bulk update, and
              bulk delete.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e70 ">
              <p>UniqueIdUtil has been updated to accept both the legacy and current engine ID list
                formats, so bulk cart operations work regardless of which OmniStudio engine the org is running.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Bulk cart operations may fail with a type conversion error if RollbackIPChanges is
                      set to true in Setup → Omni Interaction Configuration. This setting is off by default and
                      is intended only as a temporary emergency workaround. To resolve the issue, set
                      RollbackIPChanges to false or delete the record in Setup → Omni Interaction Configuration.
                      No redeployment is needed. A permanent fix is available in an upcoming release and can be
                      backported to a future patch on request.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
        </tbody>
      </table>

## CME 264-Patch-13

This patch contains fixes to Communications, Media, and Energy & Utilities (CME), Industries CPQ, TMF Open APIs, and Document Generation to ensure features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206281e132">Product Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206281e135">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206281e138">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e132 ">Industries CPQ</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e135 ">
              <p>Adding multiple different child products to a single parent during a Bulk Manage
                Options job fails and blocks order creation. The backend logic (BulkMACDService) incorrectly
                adds the parent OrderItem to an update list after every child addition. When two child line
                items share the same parent, the parent gets added to the update list twice, causing Apex to
                throw a System.ListException: Duplicate id in list error and crashing the job.</p>
              <p style="margin-bottom:0;">When
                repricing an order, the system fetches promotion Price List Entries (PLEs) without
                filtering by the offers actually in the order. This causes adjustment records to be created
                for unrelated bundle products that share the same promotion but aren’t in the current
                order.</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e138 ">
              <p>Just before the DML, the list is de-duplicated by Id. This ensures that even when
                multiple child options are added to the same parent, the parent is only staged for update
                once, preventing the System.ListException and allowing the bulk job to complete
                successfully.</p>
              <p style="margin-bottom:0;">The offer-ID filter already existed for Assets but was gated inside an
                asset-only code block. Moving that filter to apply to OrderItems as well ensures only PLEs
                matching the current order’s offers are returned, preventing spurious adjustment
                records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e132 ">Industries CPQ</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e135 ">Enhanced caching Compile Pricing chunks its work by Price List Entry (PLE). A product
              that appears in multiple price lists lands in multiple chunks and gets priced and written to
              CachedAPIResponse__c once per chunk. This causes a sandbox to accumulate around 400K to 600K
              rows in a single Compiled Caching Batch job execution (many entries of the same cache key
              present across multiple Active/Processing Snapshots). This occurs when the customer org has
              more than 200K to 300K PLEs present. When the system later looks up those keys, every
              duplicate is returned, hitting Apex’s 50,001 query row governor limit and crashing.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e138 ">Chunk by Product instead of by PLE, so each product appears in exactly one chunk and
              is written once. The change is opt-in via a new CPQ setting
              EnableCompilePricingProductBookmarks (default off). When enabled, the bookmark step builds
              Id-based bookmarks over Product2 (filtered to products that have a PLE in the selected price
              lists); Compile Pricing uses those bookmarks instead of PLE chunking. If the bookmark step
              didn’t run, it falls back to the existing PLE chunking. Non-enhanced mode and the
              incremental path are untouched.</td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e132 ">TMF Open APIs</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e135 ">When the TMF Open API code was installed from the managed package and Integration
              Procedures ran on the OmniStudio standard runtime, TMF620 (Product Catalog) and TMF622
              (Product Ordering) GET requests returned an empty response or the error "No input objects
              sent." The TMF model classes returned in the Integration Procedure output couldn't be
              serialized by the standard runtime.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e138 ">This patch resolves the issue. The TMF620 and TMF622 model classes now allow
              serialization, so the GET Integration Procedures return data on the OmniStudio standard
              runtime in managed-package orgs.</td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e132 ">Document Generation</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e135 ">When administrators or users with a Salesforce Platform license generated a document
              on an Experience Cloud site by using the standard Single Docx managed package OmniScript,
              the document preview failed with an error.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e138 ">This patch resolves the issue. Document preview now renders and is visible for the
              users with Salesforce Platform License on Experience Cloud sites.</td>

          </tr>
        </tbody>
      </table>

## CME 264.11.900.665

This patch contains fixes to Communications, Media, and Energy & Utilities (CME), Industries CPQ, Enterprise Sales Management, TMF Open APIs, Omnistudio to ensure features work correctly.

  
| Product Area | Issue | Description |
| --- | --- | --- |
| Industries CPQ | Previously, identifying problematic cart line items required users or systems to manually parse through individual text messages, making it difficult to quickly isolate items with blocking errors or non-blocking warnings. | Industries CPQ now automatically flags problematic quote, order, and opportunity line items using HasError and HasWarning checkboxes based on validation, pricing, cardinality, and attribute conditions. This is applicable only for standard cart APIs and two classic cart APIs (runCartValidations and Change to Quote). |
| Industries CPQ | A broken access control vulnerability allowed users without proper Create, Update, or Delete permissions to modify product records and attributes when using the Service Console. While the Vlocity Product Designer correctly enforced object-level CRUD (Create, Read, Update, Delete) checks, the Service Console path bypassed these permissions, allowing unauthorized data manipulation. | Explicit object-level CRUD validation has been added to all mutating entry points on the previously unguarded Service Console path (including ProductAttributeService and ProductAttributesDisplayController). Both application paths now identically enforce user permissions before executing changes. This security update is backed by a default-on killswitch, allowing administrators to restore the previous behavior if necessary. |
| TMF Open APIs | Due to limited extensibility, the TMF622 v4 Product Ordering API prevented support for tailored client requirements. Specifically, users were unable to incorporate custom fields into sub-resources like Order Items, restricting adaptation to specific operational needs. | The TMF622 v4 Product Ordering API has been enhanced to expand inbound API flexibility for unique business needs. Organizations can now add custom fields to sub-resources like Order Items, allowing seamless adaptation of standard endpoints to align with technical demands and streamline deployment. |
| Enterprise Sales Management | In Standard Cart-enabled orgs, performing ESM bulk inline attribute updates bypassed Standard Cart APIs. This caused custom pricing to fail due to a missing cartDocument, preventing sales reps from completing crucial bulk edits and disrupting sales workflows. | ESM bulk attribute updates now route pricing through Standard Cart APIs when enabled. Properly populating cartDocument resolves custom pricing failures. Sales reps can execute bulk edits without workarounds, ensuring reliable ESM functionality and accelerating overall deal-cycle times. |
| Enterprise Sales Management | Technical attribute failures during fetch, update, or bulk operations on Quote Line Items (QLIs) failed silently or caused inventory data mismatches. Without clear error reporting, identifying and troubleshooting these failures was slow, leading to inconsistent inventory records, invalid order submissions, and increased operational diagnostic costs. | Explicit validation and error reporting now surface clear, actionable errors during technical attribute updates. Aligned schema lengths prevent downstream write failures, eliminating bad submissions and custom error-handling paths. This ensures high data consistency between quotes and inventory while accelerating order resolution times. |

## CME 264.10.1.900.664

This patch contains fixes to Communications, Media, and Energy & Utilities (CME), Enterprise Sales Management, Industries CPQ, and Omnistudio to ensure features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206281e322">Product Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206281e325">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206281e328">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e322 ">Enterprise Sales Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e325 ">On Enterprise Order carts, Bulk Apply Adjust Price was hard to use: Member/Group
              columns were blank, Advanced Selection forced parent-and-child and ignored an unchecked
              root, the product list did not scroll, and Recurring/One Time totals often stayed stale
              after Save.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e328 ">Member/Group now resolves from the line’s object type. Advanced Selection starts empty
              and applies only ticked rows, so unchecking a bundle root is honoured. The hierarchy panel
              scrolls. Reprice runs after any successful line, at each bundle root, so totals refresh on
              Save.</td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e322 ">Industries CPQ</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e325 ">
              <p>Search terms, sort fields, and group-by values entered by a user are directly embedded
                into database queries without any sanitization or escaping. An authenticated Product Console
                or EPC user can manipulate these inputs to alter query results or expose data they should
                not see.</p>
              <p style="margin-bottom:0;">The attachment preview component inserts the stored URL value directly into the
                page as raw HTML. Since the URL field accepts any text, an attacker can store a malicious
                value that runs as a script when another user opens the preview.</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206281e328 ">
              <p>Sanitize all user-provided inputs before they reach the query, escape search terms,
                and restrict sort and group fields to a known safe list of column names. Ensure all queries
                run with user-level permissions so field-level security is enforced.</p>
              <p style="margin-bottom:0;">Set the URL as a safe
                attribute on the element rather than injecting it as raw HTML. Additionally, restrict the
                URL field server-side to reject characters like quotes and angle brackets that could be
                used to break out of the expected value.</p>
            </td>

          </tr>
        </tbody>
      </table>

## CME 264.9.900.661

This patch contains security fixes to Communications, Media, and Energy & Utilities (CME), Contract Lifecycle Management, and Omnistudio to ensure features work correctly.

## CME 264.8.900.660

This patch contains fixes to Communications, Media, and Energy & Utilities (CME), and Industries CPQ to ensure features work correctly.

  
| Product Area | Issue | Description |
| --- | --- | --- |
| Industries CPQ | When Enhanced Caching is enabled, the CompilePCP process uses a bookmark to track its position between chunks. The bookmark is saved under names like PriceListEntry or Promotion, but read back under the name PCP — a name that is never written. So every chunk after the first resets to page one, re-fetches the same records, and never caches new PCP records, leaving standalonePCPcachekeys empty or incomplete. The fix is to align the read and write sides on the same key name, so the bookmark is found correctly and each chunk resumes from where the previous one ended. | The fix is to change the read site in compileStandalonePCPEnhanced to look up PriceListEntry instead of PCP, which ensures the bookmark saved at the end of one chunk is found at the start of the next, so pagination advances correctly and all PCP records are fully cached. |
| Industries CPQ | When parallel pricing workers run simultaneously, they can generate cache entries with the same natural identity — derived from Type\_\_c, CacheKey\_\_c, OverflowSequence\_\_c, and ConfigurationSnapshotId\_\_c. When the upsert runs, duplicate identities compete to update the same row, causing Salesforce to throw `UNABLE_TO_LOCK_ROW or DUPLICATE_VALUE` errors that exhaust retries and fail the compile job. To avoid this, workers are currently forced to run sequentially, which eliminates the contention but significantly slows the overall compile time. | The fix is to restore parallel execution and resolve duplicates in a cleanup step after all workers finish. Since duplicate rows always carry the same compiled response for the same natural identity, workers can write freely in parallel without coordination. Once all workers complete, a final job groups rows by UniqueIdentifier\_\_c, retains one canonical row per group, and deletes the rest. This restores parallel throughput while guaranteeing a single canonical row per natural identity in the final cache. |

## CME 264.7.900.659

This patch contains fixes to Communications, Media, and Energy & Utilities (CME), Industries CPQ, and Energy & Utilities to ensure features work correctly.

  
| Product Area | Issue | Description |
| --- | --- | --- |
| Energy & Utilities - Self-Serve Portal | When the Self-Serve Portal created a customer community user and assigned a permission set, it didn't verify that the request was for a customer community user. Also, the EnergySelfServiceGuestUser permission set gave guest users read access to fields that store credentials and personal information, and some queries didn't consistently use bind variables. | The Self-Serve Portal now creates a customer community user and assigns the permission set only when the user's profile is a Customer Community profile with a Customer Community license. The EnergySelfServiceGuestUser permission set no longer gives guest users read access to credential and personal information fields. Queries in the Self-Serve Portal now use bind variables to help prevent SOQL injection. |
| Industries CPQ | Bulk Disconnect fails silently on MACD orders when the underlying product's Selling End Date and End Date are in the past. The product effectivity check, which determines whether a product is sellable, is applied before the Disconnect operation runs. As a result, expired products are filtered out and never reach the disconnect step, causing the working cart to render a blank page and the Bulk Disconnect to fail without any error message. This prevents customers from disconnecting already-provisioned assets once the product's selling window has closed, which is a legitimate business operation. The only available workaround is to temporarily clear or forward-date the Selling End Date on the affected products, run the Bulk Disconnect, and then restore the original dates, an approach that is operationally painful, not scalable, and risks pricing and catalog drift. | Decouple the product sellability check from Disconnect and Bulk Disconnect flows so that it applies only to ADD and New Sale actions. The working cart must load all in-scope assets for disconnection even when the underlying product's Selling End Date and End Date are in the past, and the operation must complete end-to-end with proper success or failure feedback. The existing sellability check for ADD flows, the Selling End Date and End Date sync behavior on Product2, and all non-expired product flows remain unchanged. Public documentation must be updated to clarify the Selling End Date and End Date relationship and the permitted behavior for Disconnect on expired products. |
| Industries CPQ | When a product that carries a promotion attribute override is migrated between orgs through a VBT DataPack import, the attribute metadata override can arrive empty in the target org, leaving CompiledAttributeOverride\_\_c. AttributeMetadataChanges\_\_c blank so the CAO record exists but has no effect. The root cause is that the override delta is calculated as the difference between the product’s baseline attribute metadata and the override’s metadata. During the import, the product is recompiled in a way that folds the override’s own values back into the product baseline, so when the delta is computed, the two sides match and the difference comes out empty. | Product recompilation during DataPack import now rebuilds the baseline from base attribute assignments only, excluding override values, so the baseline stays clean and the override delta is computed and populated correctly. The fix also re-establishes the link between the override definition and its compiled override record, so the compiled override record is no longer left dangling after import. The change is delivered behind a Core gate (com.salesforce.industries.cpq.updateProductJsonOnDatapack) that is off by default; existing behavior is unchanged until the gate is registered and opened in Core, at which point DataPack imports populate the field correctly with no manual steps required. |
| Industries CPQ | A user with Read-only access to Product2 and no Edit permission on AttributeAssignment\_\_c can successfully save product attribute changes in the Service Console, bypassing object-level CRUD enforcement. The save commits without an insufficient-privilege error, allowing unauthorized updates to Product2 and AttributeAssignment\_\_c records, and unauthorized creation of Product2 templates via the Save Template path. The same user is correctly blocked in the Product Designer with an insufficient-privilege error. The root cause is that the Service Console save path in ProductAttributesDisplayController.saveAttributesV2 performs no explicit CRUD check before executing DML. The only permission gate runs in the constructor, is never invoked for static remote actions, checks the wrong verb, and swallows its exception. As a result, all DML in ProductAttributeService executes without validating object permissions. | Add explicit object-permission checks before all database write operations in ProductAttributeService. Before saving or updating product attributes, the code must verify that the current user has Edit permission on Product2 and AttributeAssignment\_\_c. Before creating a product template, the code must verify that the user has Create permission on both objects. If the user lacks the required permission, the operation must be blocked and return an insufficient-privilege error, consistent with the behavior already enforced in the Product Designer. As an additional layer of defense, field-level security checks must be applied to ensure users cannot write to fields they do not have access to. The same permission checks must also be extended to the delete and upsert operations on the same page, specifically the delete attribute, delete category, and save product configurations actions, to ensure consistent enforcement across all write paths. Finally, add test coverage to confirm that a Read-only user is blocked from saving or creating records, and that a user with the correct permissions can still complete these operations successfully. |