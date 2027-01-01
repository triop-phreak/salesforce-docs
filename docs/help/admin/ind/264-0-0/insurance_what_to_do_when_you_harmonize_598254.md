---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1185cfeace6185074fd763874289b8d2bb4697240e97d1638ff40d0446e9de0
title: How to Harmonize
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_what_to_do_when_you_harmonize_598254.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_what_to_do_when_you_harmonize_598254.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d04b8b75e6cc17db91c08382186b65516bb70fc4e0eac44e6e0d79797fd80f08
description: Before you make the switch to the Salesforce data model, analyze and prepare your org. Recreate custom data, run migration scripts, and update reports and dashboards. These tasks bring your org into harmony with the new data model.
products:
  - Insurance
release: "264"
---
# How to Harmonize

Before you make the switch to the Salesforce data model, analyze and prepare your org. Recreate custom data, run migration scripts, and update reports and dashboards. These tasks bring your org into harmony with the new data model.

- Inventory All Data Model Extensions
    
    Complete required tasks for any custom data model extensions on the Asset, Insurance Policy, Claim, and Group Benefits objects in your org.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73555e48">
                  <p style="margin-bottom:0;">Data Model Extension</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73555e54">
                  <p style="margin-bottom:0;">Tasks</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Data Model Extension" class="slds-cell-wrap" style="vertical-align:top;" headers="d73555e48 ">
                  <p style="margin-bottom:0;">Extension fields</p>
                </td>

                <td data-label="Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d73555e54 ">
                  <p style="margin-bottom:0;">Recreate all extension fields on the Insurance Policy objects</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Data Model Extension" class="slds-cell-wrap" style="vertical-align:top;" headers="d73555e48 ">
                  <p style="margin-bottom:0;">Custom objects</p>
                </td>

                <td data-label="Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d73555e54 ">
                  <ul>
                    <li>
                      <p>Recreate all custom objects that act as master details to other entities</p>
                    </li>

                    <li>
                      <p>Replace lookup fields from existing entities with the new entities</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Data Model Extension" class="slds-cell-wrap" style="vertical-align:top;" headers="d73555e48 ">
                  <p style="margin-bottom:0;">Plan data migration for your production orgs</p>
                </td>

                <td data-label="Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d73555e54 ">
                  <p>Learn how object fields in your current data model correspond to object fields in the Salesforce data model. Use these field mappings when you create scripts that move data from one model to the other.</p>
                  <ul>
                    <li>
                      <p>Insurance Industries Extension Model Extension</p>
                      <p>See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_fsc_extension_to_insurance_policy_harmonizedobject_catalog_598366.htm&amp;release=264.0.0&amp;type=5" title="Learn how fields in the Insurance Industries Extension object model correspond to fields in the Insurance Policy object model. Use these field mappings when you create scripts that move insurance policy data from one model to the other.">Insurance Industries Extension to Insurance Policy Object Model Mapping</a>.</p>
                    </li>

                    <li>
                      <p>Asset Object Model Extension</p>
                      <p>See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_asset_to_insurance_policy_object_model_mapping_599506.htm&amp;release=264.0.0&amp;type=5" title="Learn how fields in the Asset object model correspond to fields in the Insurance Policy object model. Use these field mappings when you create scripts that move insurance policy data from one model to the other.">Asset to Insurance Policy Object Model Mapping</a>.</p>
                    </li>

                    <li>
                      <p>Claims Object Model Extension</p>
                      <p>See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insuranceclaimc_to_fsc_claim_harmonizedobject_model_mapping_600958.htm&amp;release=264.0.0&amp;type=5" title="Learn how fields in the Vlocity managed package object model correspond to fields in the Salesforce object model. Use these field mappings when you create scripts that move claims data from one model to the other.">Vlocity InsuranceClaim__c to FSC Claim Harmonized Object Model Mapping</a>.</p>
                    </li>

                    <li>
                      <p>Group Benefits Object Model Extension</p>
                      <p>See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_object_to_group_benefits_standard_object_model_mapping.htm&amp;release=264.0.0&amp;type=5" title="Learn how fields in the Vlocity Group Benefits object model correspond to fields in the Salesforce object model. Use these field mappings when you create scripts that move Group Benefits data from one model to the other.">Vlocity Object to Group Benefits Standard Object Model Mapping</a>.</p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
- Inventory Your Omnistudio Data Mappers
    
    Identify Data Mappers that reference the old objects and fields and replace them with new Data Mappers that reference the new objects and fields.
- Check Data Sources on FlexCards and Classic Cards
    
    Complete required tasks based on the data source used for each of your classic cards or FlexCards.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73555e221">
                  <p style="margin-bottom:0;">Data Source</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73555e227">
                  <p style="margin-bottom:0;">Tasks</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d73555e221 ">
                  <p style="margin-bottom:0;">Data Mapper</p>
                </td>

                <td data-label="Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d73555e227 ">
                  <p style="margin-bottom:0;">Replace with new Data Mappers you've created that reference the new objects and fields.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d73555e221 ">
                  <p style="margin-bottom:0;">Custom Apex</p>
                </td>

                <td data-label="Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d73555e227 ">
                  <p style="margin-bottom:0;">Replace with new custom Apex you've developed that references the new objects and fields, or do a <strong class="uicontrol">Save &amp; Fetch</strong> if you've replaced the fields in the existing Apex code.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d73555e221 ">
                  <p style="margin-bottom:0;">SOQL</p>
                </td>

                <td data-label="Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d73555e227 ">
                  <p style="margin-bottom:0;">Formulate new queries that reference the new objects and fields.</p>
                </td>

              </tr>
            </tbody>
          </table>
- Check Custom LWCs
    
    If you're using old fields in any custom LWCs you've created, update them.
- Analyze Custom Apex Code
    
    If any of your custom Apex code uses old fields, replace them with the new fields.
- Reports and Dashboards
    
    Some of your reports and dashboards probably pull insurance policy data from the object model you currently use. Modify or recreate these to pull from the new object model.