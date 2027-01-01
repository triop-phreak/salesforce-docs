---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3df7ade1cb6ec3e3baf589ce0a9e940b193fc8e7acaf2be67ea6e05dfcb7aeea
title: Configuration Setup for Enhanced Compile Cart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configuration_setup_for_enhanced_compile_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configuration_setup_for_enhanced_compile_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8845257a63a0dd231aa3db988e9d03bdea66e99ffecd97c2451650bf01212ced
description: Configurable chunk sizes help you tune performance for large datasets. This setting balances the number of records per transaction against memory consumption. By optimizing the balance, you reduce the total number of asynchronous jobs and shorten the overall execution time.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configuration Setup for Enhanced Compile Cart

Configurable chunk sizes help you tune performance for large datasets. This setting balances the number of records per transaction against memory consumption. By optimizing the balance, you reduce the total number of asynchronous jobs and shorten the overall execution time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d393957e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d393957e76 ">Set of Permissions for Enhanced Compile Cart:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d393957e76 ">CME Managed Package</td>

          </tr>
        </tbody>
      </table>

Before initiating the process, enable the Standard CPQ Feature and provide valid Price List IDs to define the job's scope. Configure the NumberOfProductBundleProcessPerJob parameter to establish the minimum baseline for all chunking operations.

1. Go to the CPQ Configuration Setup under **Vlocity CMT Administration**.
2. Create or update a record with this information.
    1. Name: EnableEnhancedCompileCachingMode
    2. SetupValue\_\_c: True
3. Optional Step: Set the chunk size configuration.
    
    The system uses default chunk sizes optimized for most use cases. It only overrides the settings with a custom JSON configuration if a specific step triggers a Governor Limit error. Prefer the default configuration as an alternate.
    
    Create a CPQ Configuration Setup record:
    
    1. Name: EnhancedCompileCachingChunkingSize
    2. SetupValue\_\_c: JSON
4. See the JSON script for configuration parameters:
    
    ```javascript
    {"CompileContextRule": <number>,"CompilePCP": 
    <number>,"CompileProductHierarchy": <number>,"CompilePricing": 
    <number>,"CompilePriceListToPBERanges": 
    <number>,"CompilePromoItems": <number>}
    ```