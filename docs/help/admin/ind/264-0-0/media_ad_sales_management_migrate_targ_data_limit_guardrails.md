---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7988ef2d95e5d1be30489c9915445b556e4ad60d78e17f9955fa2adc71967315
title: Limitations and Guardrails for Targeting Data Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_migrate_targ_data_limit_guardrails.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_migrate_targ_data_limit_guardrails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d434c600825178b83cb7d600dcc31ce928c15c7f1d1c9dc243f8ceeee156be22
description: Understand the limitations, guardrails, and data association behavior when migrating targeting data using Data Processing Engine templates. Review this information before preparing your CSV files for import.
products:
  - Media
release: "264"
---
# Limitations and Guardrails for Targeting Data Migration

Understand the limitations, guardrails, and data association behavior when migrating targeting data using Data Processing Engine templates. Review this information before preparing your CSV files for import.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

Self-lookups are not supported during data migration. A self-lookup is a field on an object that references another record on the same object — for example, a child category that references a parent category. During import, the DPE cannot automatically create hierarchical relationships between records within the same object. After the import completes, establish these relationships separately using Apex logic, Data Loader, or a Flow. The following self-lookup relationships are not created during import:

| Object | Scenario |
| --- | --- |
| Ad Target Category | A child category referencing a parent category |
| Ad Target Category Segment | A child segment referencing a parent segment |
| Ad Target Segment Value | A child value referencing a parent value |

Review the following limits before importing data. Exceeding these limits results in job failure.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d94156e96">Guardrail</th>
        <th class="slds-cell-wrap" scope="col" id="d94156e99">Limit</th>
        <th class="slds-cell-wrap" scope="col" id="d94156e102">Applies To</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Guardrail" headers="d94156e96">Maximum records processed via DML </td>
        <td class="slds-cell-wrap" data-label="Limit" headers="d94156e99">10,000</td>
        <td class="slds-cell-wrap" data-label="Applies To" headers="d94156e102">Both templates </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Guardrail" headers="d94156e96">Maximum records queried via SOQL </td>
        <td class="slds-cell-wrap" data-label="Limit" headers="d94156e99">50,000</td>
        <td class="slds-cell-wrap" data-label="Applies To" headers="d94156e102">Both templates </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Guardrail" headers="d94156e96">Maximum CSV file size </td>
        <td class="slds-cell-wrap" data-label="Limit" headers="d94156e99">12 MB (varies based on heap size)</td>
        <td class="slds-cell-wrap" data-label="Applies To" headers="d94156e102">Both templates </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Guardrail" headers="d94156e96"> Maximum new records per row </td>
        <td class="slds-cell-wrap" data-label="Limit" headers="d94156e99">3</td>
        <td class="slds-cell-wrap" data-label="Applies To" headers="d94156e102">Both templates </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Guardrail" headers="d94156e96"> Total records in source objects (Ad Target Category, Ad Target Category Segment,
          Ad Target Segment Value, Product2, Product Classification)</td>
        <td class="slds-cell-wrap" data-label="Limit" headers="d94156e99">50,000</td>
        <td class="slds-cell-wrap" data-label="Applies To" headers="d94156e102">
          <p>AssignTargetingDataCSVTemplate.csv</p>
        </td>
      </tr>
    </tbody></table>