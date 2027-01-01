---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e004655f754a224d77e09ee98b35b91be43b2960ebc43f84bee24b2c5c5a837
title: Populate Reference Time (vlocity_cmt__CatalogItemReferenceDateTime__c) field for all XLIs/Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_populate_reference_time__vlocity_cmt__catalogitemreferencedatetime__c__field_for_all_xlis_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_populate_reference_time__vlocity_cmt__catalogitemreferencedatetime__c__field_for_all_xlis_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 135b1804bb366978dd7c743c4cec2adf8b392dc754198db2ce61f61ab459d41e
description: This job populates the CatalogItemReferenceDateTime__c field in existing XLI records, such as OpportunityLineItem, QuoteLineItem, OrderLineItem, and Assets.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Populate Reference Time (vlocity\_cmt\_\_CatalogItemReferenceDateTime\_\_c) field for all XLIs/Assets

This job populates the `CatalogItemReferenceDateTime__c` field in existing XLI records, such as OpportunityLineItem, QuoteLineItem, OrderLineItem, and Assets.

This batch job uses the ResolveRefDate Interface interface for fetching the reference dates which enables the users to use their own implementation if needed.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

This job doesn't update assets imported from external sources and their asset-based XLIs. You must populate the Reference Time (CatalogItemReferenceDateTime\_\_c) for those imported assets and XLIs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d382932e44">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d382932e50">
            <p style="margin-bottom:0;">CME Summer '21 or later.</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d382932e44 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="CME Summer '21 or later." class="slds-cell-wrap" style="vertical-align:top;" headers="d382932e50 ">
            <p style="margin-bottom:0;">PopulateCatalogItemReferenceDateTimeJob</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d382932e44 ">
            <p style="margin-bottom:0;">Where to Run this Job</p>
          </td>

          <td data-label="CME Summer '21 or later." class="slds-cell-wrap" style="vertical-align:top;" headers="d382932e50 ">
            <p style="margin-bottom:0;">Upgrade Jobs link on the CMT Administration tab.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d382932e44 ">
            <p style="margin-bottom:0;">Risks of Running this
              Job</p>
          </td>

          <td data-label="CME Summer '21 or later." class="slds-cell-wrap" style="vertical-align:top;" headers="d382932e50 ">
            <p style="margin-bottom:0;">Low Risk</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d382932e44 ">
            <p style="margin-bottom:0;">When Not to Run this
              Job</p>
          </td>

          <td data-label="CME Summer '21 or later." class="slds-cell-wrap" style="vertical-align:top;" headers="d382932e50 ">
            <p style="margin-bottom:0;">This job is not available when Versioning is enabled.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d382932e44 ">
            <p style="margin-bottom:0;">When to Run this Job</p>
          </td>

          <td data-label="CME Summer '21 or later." class="slds-cell-wrap" style="vertical-align:top;" headers="d382932e50 ">
            <p style="margin-bottom:0;">Before enabling <strong class="uicontrol">Versioning</strong> in Vlocity CMT
              Administration &gt; Enable Features.</p>
          </td>

        </tr>
      </tbody>
    </table>