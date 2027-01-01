---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 663c738b012d66d373e72faccaba206c8134ddc8b16b8d658fdc25aa117b49c9
title: Data Cloud Governance Feature Availability by License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_gov_feature_availability.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_gov_feature_availability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ae16ff90ce1c53815521bb6385d16bcf7a3db5e22c8cde97e9e8732ca0a5415
description: Salesforce offers a tiered licensing model for data governance within Data 360, enabling customers to scale from foundational governance to advanced, AI-driven controls. Understand which data governance features are available with which Data Cloud license.
products:
  - Data 360
release: "264"
---
# Data Cloud Governance Feature Availability by License

Salesforce offers a tiered licensing model for data governance within Data 360, enabling customers to scale from foundational governance to advanced, AI-driven controls. Understand which data governance features are available with which Data Cloud license.

## Features Available to All Data 360 Orgs

The following governance features are included at no extra cost with the standard Data Cloud license.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d193721e44">Feature Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d193721e47">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature Area" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d193721e44 ">Access Control</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d193721e47 ">Object-level security (OLS), field-level security (FLS), row-level security
              (RLS), and RLS with joins (structured data only)</td>

          </tr>
          <tr class="">
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d193721e47 ">OLS and FLS support for unstructured data</td>

          </tr>
          <tr class="">
            <td data-label="Feature Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d193721e44 ">Tagging</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d193721e47 ">Manual tagging of data for governance</td>

          </tr>
          <tr class="">
            <td data-label="Feature Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d193721e44 ">Permission Models</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d193721e47 ">Additive permission sets for role-based and attribute-based governance</td>

          </tr>
        </tbody>
      </table>

## Features Included in Data 360 Dynamic Data Masking

Protect structured and unstructured data in real time with dynamic masking. These features are only available with an add-on license.

 
| Feature | Description |
| --- | --- |
| AI-Assisted Tagging | Identifies sensitive fields for masking using AI for structured data |
| Dynamic Data Masking | Obfuscates sensitive data in real time based on role or context (for example, Personally Identifiable Information (PII) masking) for structured and unstructured data |
| Automatic Content Tagging | Automatically applies tags to unstructured files based on a configurable confidence threshold. Data 360 applies tags at or above the threshold and doesn’t apply the rest. |

## Licensing Requirements

Dynamic data masking includes all features in the Data 360 license.

  
| Governance Capability | Included with Data 360 | Included in Dynamic Data Masking |
| --- | --- | --- |
| OLS / FLS / RLS (Structured) | Yes | Yes |
| RLS with Joins (Structured) | Yes | Yes |
| OLS / FLS (Unstructured) | Yes | Yes |
| Manual Tagging | Yes | Yes |
| AI-Assisted Tagging | No | Yes |
| Dynamic Masking (Structured and Unstructured) | No | Yes |