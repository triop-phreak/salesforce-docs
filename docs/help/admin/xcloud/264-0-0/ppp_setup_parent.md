---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a934bbcefc5fa1904877c957c657d7a99d7f9acf2eadc6b3a659caffa15abb8
title: Set Up Penny Perfect Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ppp_setup_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ppp_setup_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a9e5ea5efe1e00d6ffb23356efd45818714df4bbd1d312a634a2d528fbd9fb6
description: Build the pricing metadata in order — key types, search strategies, specifications, and calculation schemas — then load your condition data.
products:
  - Manufacturing
release: "264"
---
# Set Up Penny Perfect Pricing

Build the pricing metadata in order — key types, search strategies, specifications, and calculation schemas — then load your condition data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions in Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.">required add-ons</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3724e73">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3724e73 ">To configure pricing components and expression sets</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3724e73 ">Manage Advanced Pricing AND Manage Business Rules Engine</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3724e73 ">To configure procedure plans</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3724e73 ">Manage Advanced Pricing</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3724e73 ">To import pricing condition data</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3724e73 ">Manage Advanced Pricing AND Manage Data Pipelines</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-penny_perfect_pricing-264-0-0-production-enus/405f89f1-1dac-4672-9eac-ab700b9a1408/images/icon_note.png)

Note If you use Penny Perfect Pricing in the Consumer Goods Cloud managed package, where pricing objects use the `cgcloud__` namespace, see [Setup for Penny Perfect Pricing (Enhanced Data Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_pricing_configuration_steps_new.htm&language=en_US).

The standard implementation sequence for Penny Perfect Pricing requires that you configure Key Types, define Search Strategies, establish Pricing Specifications, and build Calculation Schemas before populating your pricing condition data.

## Configuration Sequence Overview

Complete the setup tasks in the following sequential order. Each step builds upon the metadata created in previous steps.

1. **Create Pricing Key Type** — Define lookup keys and attribute maps.
2. **Create Pricing Search Strategy** — Configure prioritized search steps.
3. **Create Pricing Specification** — Define calculation behavior and scales.
4. **Create Pricing Calculation Schema** — Build sequential calculation steps.
5. **Create Procedure Plan** — Map schema determination parameters.
6. **Load Pricing Condition Data and Run Job** — Import ERP data and run the **External Pricing Key Value Consolidation** job.

- **[Create a Pricing Key Type](https://help.salesforce.com/s/articleView?id=xcloud.ppp_create_key_type.htm&release=264.0.0&type=5)**  
    Create pricing key types that tell the system how to search for pricing rules.
- **[Create a Pricing Search Strategy](https://help.salesforce.com/s/articleView?id=xcloud.ppp_create_search_strategy.htm&release=264.0.0&type=5)**  
    Configure the prioritized sequence of search steps used to look up pricing conditions.
- **[Create a Pricing Specification](https://help.salesforce.com/s/articleView?id=xcloud.ppp_create_specification.htm&release=264.0.0&type=5)**  
    Define calculation behavior, rounding, and scale conditions for a pricing element.
- **[Create a Pricing Calculation Schema](https://help.salesforce.com/s/articleView?id=xcloud.ppp_create_calc_schema.htm&release=264.0.0&type=5)**  
    Build the ordered sequence of condition steps used to calculate order and line-item prices.
- **[Create a Procedure Plan to Determine the Pricing Calculation Schema](https://help.salesforce.com/s/articleView?id=xcloud.ppp_create_procedure_plan.htm&release=264.0.0&type=5)**  
    Configure the schema determination engine that maps order pricing type and Internal Organization Unit to a Calculation Schema in Penny Perfect Pricing.
- **[Load Pricing Condition Data and Run the External Pricing Key Value Consolidation Job](https://help.salesforce.com/s/articleView?id=xcloud.ppp_load_condition_data.htm&release=264.0.0&type=5)**  
    Import pricing condition data from your ERP system, then run the consolidation job that prepares it for runtime lookups.