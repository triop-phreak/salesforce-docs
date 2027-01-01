---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70c7bed623410db47422eaf1de0a50341307906ed50cab5a66ea0fdb48038e9c
title: Create Cache Translation Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_cache_translation_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_cache_translation_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1101cb36f34cb9d0ed9418c643b9542e18551b22fde4640322576af1e89af78e
description: This job creates cache data for products and promotions to support search and sort in getProductList and getPromotionList. This job copies data from StringTranslation__c and Product/Promotion objects and fills CachedProduct2Translation__c and CachedPromotionTranslation__c
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Cache Translation Data

This job creates cache data for products and promotions to support search and sort in `getProductList` and `getPromotionList`. This job copies data from `StringTranslation__c` and Product/Promotion objects and fills `CachedProduct2Translation__c` and `CachedPromotionTranslation__c`

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d278043e47">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d278043e53">
            <p style="margin-bottom:0;">Summer '18 and later</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d278043e47 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="Summer '18 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d278043e53 ">
            <p style="margin-bottom:0;">CacheTranslationCatalogBatch</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d278043e47 ">
            <p style="margin-bottom:0;">Where to Run this Job</p>
          </td>

          <td data-label="Summer '18 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d278043e53 ">
            <p>From the Vlocity CMT Administration page:</p><a name="comms_create_cache_translation_data__uuid-035fa471-3b7f-3d92-5ecd-c3006da23c3d_procedure-idm231801826574462"><!-- --></a>
            <ol id="comms_create_cache_translation_data__uuid-035fa471-3b7f-3d92-5ecd-c3006da23c3d_procedure-idm231801826574462">
              <li>
                <p>Click&nbsp;Multilanguage Support
                  Jobs.</p>
              </li>

              <li>
                <p>Click the&nbsp;Start&nbsp;button
                  beside&nbsp;CREATE CACHE TRANSLATION
                  DATA.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d278043e47 ">
            <p style="margin-bottom:0;">Risks of Running This Job</p>
          </td>

          <td data-label="Summer '18 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d278043e53 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d278043e47 ">
            <p style="margin-bottom:0;">When Not to Run This Job</p>
          </td>

          <td data-label="Summer '18 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d278043e53 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d278043e47 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="Summer '18 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d278043e53 ">
            <p style="margin-bottom:0;">This job must be run whenever you have created new
              translations.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d278043e47 ">
            <p style="margin-bottom:0;">More Information</p>
          </td>

          <td data-label="Summer '18 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d278043e53 ">
            <p>This job provides the following data:</p>
            <ul>
              <li>
                <p>Job Name</p>
              </li>

              <li>
                <p>Status</p>
              </li>

              <li>
                <p>Total Batches</p>
              </li>

              <li>
                <p>Batches Processed</p>
              </li>

              <li>
                <p>Created Date</p>
              </li>

              <li>
                <p>Completion Date</p>
              </li>

              <li>
                <p>Status Detail</p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>