---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 728c635bc7e188a1dcb34e7d79d48e76327e0649f5b0a5854003c8101c944e77
title: Populate Missing Action Fields in XLIS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_populate_missing_action_fields_in_xlis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_populate_missing_action_fields_in_xlis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a8f98ff8a17fc2b8f8573d7f640d6d9dbdb230abe0bab0ffd2ad77f63dfaaeb
description: This job queries all XLIs (OrderItem, QuoteLineItem, OpportunityLineItem records) that do not have Action_c field populated, uses the ProvisioningStatus__c field value to derive value for the Action__c field and updates Action__c.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Populate Missing Action Fields in XLIS

This job queries all XLIs (OrderItem, QuoteLineItem, OpportunityLineItem records) that do not have Action\_c field populated, uses the ProvisioningStatus\_\_c field value to derive value for the Action\_\_c field and updates Action\_\_c.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164090e32">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164090e38">
            <p style="margin-bottom:0;">Upgrades from&nbsp;Salesforce Industries Communications, Media, and Energy&nbsp;Fall
              '19&nbsp;release to&nbsp;Summer '19 release.</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d164090e32 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="Upgrades from&nbsp;Salesforce Industries Communications, Media, and Energy&nbsp;Fall '19&nbsp;release to&nbsp;Summer '19 release." class="slds-cell-wrap" style="vertical-align:top;" headers="d164090e38 ">
            <ul>
              <li>
                <p>PopulateActionInQuoteItemJob</p>
              </li>

              <li>
                <p>PopulateActionInQuoteItemJob</p>
              </li>

              <li>
                <p>PopulateActionInOpptyItemJob</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d164090e32 ">
            <p style="margin-bottom:0;">Where to Run this Job</p>
          </td>

          <td data-label="Upgrades from&nbsp;Salesforce Industries Communications, Media, and Energy&nbsp;Fall '19&nbsp;release to&nbsp;Summer '19 release." class="slds-cell-wrap" style="vertical-align:top;" headers="d164090e38 ">
            <p style="margin-bottom:0;">Upgrade Jobs link on the CMT Administration tab.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d164090e32 ">
            <p style="margin-bottom:0;">Risks of Running This Job</p>
          </td>

          <td data-label="Upgrades from&nbsp;Salesforce Industries Communications, Media, and Energy&nbsp;Fall '19&nbsp;release to&nbsp;Summer '19 release." class="slds-cell-wrap" style="vertical-align:top;" headers="d164090e38 ">
            <p style="margin-bottom:0;">Low to no risk as this job populates the field only when the value is null.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d164090e32 ">
            <p style="margin-bottom:0;">When Not to Run This Job</p>
          </td>

          <td data-label="Upgrades from&nbsp;Salesforce Industries Communications, Media, and Energy&nbsp;Fall '19&nbsp;release to&nbsp;Summer '19 release." class="slds-cell-wrap" style="vertical-align:top;" headers="d164090e38 ">
            <p style="margin-bottom:0;">This job need not be run by customers who do not use custom code to directly insert
              records into XLI objects. However, running the job always is low risk.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d164090e32 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="Upgrades from&nbsp;Salesforce Industries Communications, Media, and Energy&nbsp;Fall '19&nbsp;release to&nbsp;Summer '19 release." class="slds-cell-wrap" style="vertical-align:top;" headers="d164090e38 ">
            <p style="margin-bottom:0;">When upgrading to&nbsp;Summer '19&nbsp;or later releases.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d164090e32 ">
            <p style="margin-bottom:0;">More Information</p>
          </td>

          <td data-label="Upgrades from&nbsp;Salesforce Industries Communications, Media, and Energy&nbsp;Fall '19&nbsp;release to&nbsp;Summer '19 release." class="slds-cell-wrap" style="vertical-align:top;" headers="d164090e38 ">&nbsp;</td>

        </tr>
      </tbody>
    </table>