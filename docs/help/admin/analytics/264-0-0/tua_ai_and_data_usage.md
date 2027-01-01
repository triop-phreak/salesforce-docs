---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6732c22bc067279455f23d380ecceb64e68ca82b9262e8e9807f4f6cf7d4174f
title: AI and Data Usage in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_ai_and_data_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_ai_and_data_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b8d44219afb8291304f1a5b07be85da4c5c360aadfacfb1a977da6aa269d393
description: As a Tableau Next customer, it’s important for you to know what data is being used in the features where you’ve enabled AI.
products:
  - Tableau Next
release: "264"
---
# AI and Data Usage in Tableau Next

As a Tableau Next customer, it’s important for you to know what data is being used in the features where you’ve enabled AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

This table lists both the Customer Data, which is data submitted by the Customer to our services as defined in our [Main Services Agreement (MSA)](https://www.salesforce.com/company/legal/customer-agreements/), and the usage data, which is data relating to users’ interactions with Tableau Next.

Data submitted to a feature with AI in Tableau Next enabled may be used to improve your services and features or to develop new features that you can access without additional cost.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note The features in this list do not use global models, which are models that look for aggregated, anonymous trends across multiple Tableau Next Customers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:23.076923076923077%">
        <col style="width:23.076923076923077%">
        <col style="width:38.46153846153847%">
        <col style="width:15.384615384615385%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43656e69">Product</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43656e72">Subagent</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43656e75">Data Used</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43656e78">Generative AI Model Used</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d43656e69 ">Tableau Next with the Analytics and Visualization template</td>

          <td data-label="Subagent" class="slds-cell-wrap" style="vertical-align:top;" headers="d43656e72 ">Data Analysis</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d43656e75 ">
            <p style="margin-bottom:0;">Customer Data: Actual data, numeric and textual values</p>
          </td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d43656e78 ">GPT</td>

        </tr>
        <tr class="">
          <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d43656e69 ">Tableau Next with the Semantic Modeling template</td>

          <td data-label="Subagent" class="slds-cell-wrap" style="vertical-align:top;" headers="d43656e72 ">Semantic Model Management</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d43656e75 ">
            <p>Customer Data: None</p>
            <p style="margin-bottom:0;">Sample Data: Randomly selected values used to give examples to an LLM of the types
              of possible answers, relevant only for textual values. For example, City = NY, LA,
              TLV</p>
          </td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d43656e78 ">GPT</td>

        </tr>
        <tr class="">
          <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d43656e69 ">Tableau Next with the Analytics and Visualization template</td>

          <td data-label="Subagent" class="slds-cell-wrap" style="vertical-align:top;" headers="d43656e72 ">Data Alert Management</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d43656e75 ">
            <p>Customer Data: Actual data, numeric and textual values</p>
            <p style="margin-bottom:0;">Sample Data: Randomly selected values used to give examples to an LLM of the types
              of possible answers, relevant only for textual values. For example, City = NY, LA,
              TLV</p>
          </td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d43656e78 ">GPT</td>

        </tr>
        <tr class="">
          <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d43656e69 ">Tableau Next with the Analytics Authoring (Beta) template</td>

          <td data-label="Subagent" class="slds-cell-wrap" style="vertical-align:top;" headers="d43656e72 ">
            <p>Analytics Authoring (Beta)</p>
            <p>Data 360 Exploration</p>
            <p>External Data Exploration</p>
            <p>Semantic Data Discovery</p>
            <p style="margin-bottom:0;">Analytics Asset Management</p>
          </td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d43656e75 ">Customer Data: Actual data, numeric and textual values</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d43656e78 ">Anthropic; configurable in the Agent Definition Settings for the Default
            Model.</td>

        </tr>
      </tbody>
    </table>