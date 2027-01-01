---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 147edd604768774e64f1a01e86a579a0ee588116df98b2b5cb03e0c4255acf55
title: Attribute Model Upgrade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_attribute_model_upgrade.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_attribute_model_upgrade.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a2b0993600d3cb42f0a8e1f49e39856e08b179c636eb3aa96f871d9d4d743de
description: This job is comprised of two smaller jobs that convert a JSON field into two smaller fields which are then populated.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Attribute Model Upgrade

This job is comprised of two smaller jobs that convert a JSON field into two smaller fields which are then populated.

## Product Conversion Upgrade Job

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d344248e37">
              <p style="margin-bottom:0;">Applies to</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d344248e43">
              <p>Upgrades to ​Salesforce Industries Communications, Media, and Energy Fall '18 release</p>
              <p style="margin-bottom:0;">New installs of ​Salesforce Industries Communications, Media, and Energy Fall '18 release</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e37 ">
              <p style="margin-bottom:0;">Apex Name</p>
            </td>

            <td data-label="Upgrades to ​Salesforce Industries Communications, Media, and Energy Fall '18 release New installs of ​Salesforce Industries Communications, Media, and Energy Fall '18 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e43 ">
              <p style="margin-bottom:0;"><span class="apiname">ConvertProductAttributeToV2BatchJob</span> and <span class="apiname">ConvertXliAttributeToV2BatchJob</span>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e37 ">
              <p style="margin-bottom:0;">Where to Run This Job</p>
            </td>

            <td data-label="Upgrades to ​Salesforce Industries Communications, Media, and Energy Fall '18 release New installs of ​Salesforce Industries Communications, Media, and Energy Fall '18 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e43 ">
              <p style="margin-bottom:0;">CMT Administration tab</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e37 ">
              <p style="margin-bottom:0;">Risks of Running This Job</p>
            </td>

            <td data-label="Upgrades to ​Salesforce Industries Communications, Media, and Energy Fall '18 release New installs of ​Salesforce Industries Communications, Media, and Energy Fall '18 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e43 ">
              <p style="margin-bottom:0;">Low Risk</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e37 ">
              <p style="margin-bottom:0;">When Not to Run This Job</p>
            </td>

            <td data-label="Upgrades to ​Salesforce Industries Communications, Media, and Energy Fall '18 release New installs of ​Salesforce Industries Communications, Media, and Energy Fall '18 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e43 ">
              <ul>
                <li>
                  <p>Do not run in a live production environment when orders are being taken.</p>
                </li>

                <li>
                  <p>Do not run prior to CME Fall '18.</p>
                </li>

                <li>
                  <p>Do not run without referencing <a href="https://help.salesforce.com/s/articleView?id=ind.comms_jsonattribute_v2_schema_upgrade_considerations.htm&amp;language=en_US" target="_blank">JSONAttribute v2 Schema Upgrade Considerations</a>.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e37 ">
              <p style="margin-bottom:0;">When to Run This Job</p>
            </td>

            <td data-label="Upgrades to ​Salesforce Industries Communications, Media, and Energy Fall '18 release New installs of ​Salesforce Industries Communications, Media, and Energy Fall '18 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e43 ">
              <ul>
                <li>
                  <p>When upgrading to Vlocity Communications, Media, and Technology Fall '18.</p>
                </li>

                <li>
                  <p>When installing CME Fall '18 for the first time.</p>
                </li>

                <li>
                  <p>After referencing the considerations in <a href="https://help.salesforce.com/s/articleView?id=ind.comms_jsonattribute_v2_schema_upgrade_considerations.htm&amp;language=en_US" target="_blank">JSONAttribute v2 Schema Upgrade Considerations</a>.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e37 ">
              <p style="margin-bottom:0;">More Information</p>
            </td>

            <td data-label="Upgrades to ​Salesforce Industries Communications, Media, and Energy Fall '18 release New installs of ​Salesforce Industries Communications, Media, and Energy Fall '18 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e43 ">
              <p style="margin-bottom:0;">Analyzes the existing JSONAttribute__c content on Product2, generates the new format for the JSON and adds it to the AttributeMetadata__c and AttributeDefaultValues__c fields.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Line Item Attributes Conversion

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d344248e215">
              <p style="margin-bottom:0;">Applies to</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d344248e221">
              <p>Upgrades to ​Salesforce Industries Communications, Media, and Energy Fall '18 release</p>
              <p style="margin-bottom:0;">New installs of ​Salesforce Industries Communications, Media, and Energy Fall '18 release</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e215 ">
              <p style="margin-bottom:0;">Apex Name</p>
            </td>

            <td data-label="Upgrades to ​Salesforce Industries Communications, Media, and Energy Fall '18 release New installs of ​Salesforce Industries Communications, Media, and Energy Fall '18 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e221 ">
              <p style="margin-bottom:0;">
                <code>ConvertXliAttributeToV2BatchJob</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e215 ">
              <p style="margin-bottom:0;">Where to Run This Job</p>
            </td>

            <td data-label="Upgrades to ​Salesforce Industries Communications, Media, and Energy Fall '18 release New installs of ​Salesforce Industries Communications, Media, and Energy Fall '18 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e221 ">
              <p style="margin-bottom:0;">CMT Administration tab</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e215 ">
              <p style="margin-bottom:0;">Risks of Running This Job</p>
            </td>

            <td data-label="Upgrades to ​Salesforce Industries Communications, Media, and Energy Fall '18 release New installs of ​Salesforce Industries Communications, Media, and Energy Fall '18 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e221 ">
              <p style="margin-bottom:0;">Low Risk</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e215 ">
              <p style="margin-bottom:0;">When Not to Run This Job</p>
            </td>

            <td data-label="Upgrades to ​Salesforce Industries Communications, Media, and Energy Fall '18 release New installs of ​Salesforce Industries Communications, Media, and Energy Fall '18 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e221 ">
              <ul>
                <li>
                  <p>Do not run in a live production environment when orders are being taken.</p>
                </li>

                <li>
                  <p>Do not run prior to CME Fall '18.</p>
                </li>

                <li>
                  <p>Do not run without referencing <a href="https://help.salesforce.com/s/articleView?id=ind.comms_jsonattribute_v2_schema_upgrade_considerations.htm&amp;language=en_US" target="_blank">JSONAttribute v2 Schema Upgrade Considerations</a>.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e215 ">
              <p style="margin-bottom:0;">When to Run This Job</p>
            </td>

            <td data-label="Upgrades to ​Salesforce Industries Communications, Media, and Energy Fall '18 release New installs of ​Salesforce Industries Communications, Media, and Energy Fall '18 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e221 ">
              <ul>
                <li>
                  <p>When upgrading to CME Fall '18.</p>
                </li>

                <li>
                  <p>When installing CME Fall '18 for the first time.</p>
                </li>

                <li>
                  <p>After referencing the considerations in <a href="https://help.salesforce.com/s/articleView?id=ind.comms_jsonattribute_v2_schema_upgrade_considerations.htm&amp;language=en_US" target="_blank">JSONAttribute v2 Schema Upgrade Considerations</a>.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e215 ">
              <p style="margin-bottom:0;">More Information</p>
            </td>

            <td data-label="Upgrades to ​Salesforce Industries Communications, Media, and Energy Fall '18 release New installs of ​Salesforce Industries Communications, Media, and Energy Fall '18 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d344248e221 ">
              <p style="margin-bottom:0;">Analyzes the JSONAttribute__c content on XLIs (Order Item - Opportunity line item - Quote line item - Asset), generates the new format for the JSON and adds it to the AttributeMetadataChanges__c and AttributeSelectedValues__c fields.</p>
            </td>

          </tr>
        </tbody>
      </table>