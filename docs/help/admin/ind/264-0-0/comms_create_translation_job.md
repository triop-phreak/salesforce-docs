---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbd9889d462005a218882131408efd9bc3456d8350e87ebe2811fd3efb0bda2d
title: Create Translation Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_translation_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_translation_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7762e1ba191af3b369fc289fe7ce835904a9a0d66b518a3e62d42305f133aa3
description: This job deletes the layouts that the Install Default Vlocity Objects and Layouts job creates.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Translation Job

This job deletes the layouts that the Install Default Vlocity Objects and Layouts job creates.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51808e32">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51808e38">
            <p style="margin-bottom:0;">Summer '18 and later.</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d51808e32 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="Summer '18 and later." class="slds-cell-wrap" style="vertical-align:top;" headers="d51808e38 ">
            <p style="margin-bottom:0;">StringTranslationBatch</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d51808e32 ">
            <p style="margin-bottom:0;">Where to Run this Job</p>
          </td>

          <td data-label="Summer '18 and later." class="slds-cell-wrap" style="vertical-align:top;" headers="d51808e38 ">
            <p>From the Vlocity CMT Administration page:</p><a name="comms_create_translation_job__uuid-78772daf-a468-c0ef-7cc6-47520a927f26_procedure-idm231801826574462"><!-- --></a>
            <ol id="comms_create_translation_job__uuid-78772daf-a468-c0ef-7cc6-47520a927f26_procedure-idm231801826574462">
              <li>
                <p>Click Enable Features.</p>
              </li>

              <li>
                <p>Ensure <strong class="uicontrol">Multilanguage Catalog Support</strong> is
                  enabled.</p>
              </li>

              <li>
                <p>Ensure you have the correct configuration for objects and fields
                  as described in <a href="https://help.salesforce.com/s/articleView?id=ind.comms_configuring_multi_language_support_for_shared_catalog.htm&amp;release=264.0.0&amp;type=5" title="You can configure the catalog to support over 25 different languages. Before applying these languages, you must configure the multi-language support feature for your shared catalog:">Multilanguage Field Setup</a>.</p>
              </li>

              <li>
                <p>Click&nbsp;Multilanguage Support
                  Jobs.</p>
              </li>

              <li>
                <p>Click the&nbsp;Start&nbsp;button
                  beside&nbsp;CREATE TRANSLATION
                  JOB.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d51808e32 ">
            <p style="margin-bottom:0;">Risks of Running This Job</p>
          </td>

          <td data-label="Summer '18 and later." class="slds-cell-wrap" style="vertical-align:top;" headers="d51808e38 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d51808e32 ">
            <p style="margin-bottom:0;">When Not to Run This Job</p>
          </td>

          <td data-label="Summer '18 and later." class="slds-cell-wrap" style="vertical-align:top;" headers="d51808e38 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d51808e32 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="Summer '18 and later." class="slds-cell-wrap" style="vertical-align:top;" headers="d51808e38 ">
            <p style="margin-bottom:0;">This job must be run by the product administrator whenever there is
              a change to the products.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d51808e32 ">
            <p style="margin-bottom:0;">More Information</p>
          </td>

          <td data-label="Summer '18 and later." class="slds-cell-wrap" style="vertical-align:top;" headers="d51808e38 ">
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