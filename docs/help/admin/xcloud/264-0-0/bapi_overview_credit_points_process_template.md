---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81236a2807bc0d857c33b7acdd523a506c9b96652db94098d2fd0b7befbef366
title: Overview of the Credit Points to Members Process Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/bapi_overview_credit_points_process_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.bapi_overview_credit_points_process_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85d76833852e3a3df6577be476d3a6b0ed3546086fde8e2ca495581f7877158d
description: Learn about the Credit Points to Member process template and its components. Also, understand how you can use the template to create loyalty program processes based on your requirements and execute the processes.
products:
  - Loyalty Management
release: "264"
---
# Overview of the Credit Points to Members Process Template

Learn about the Credit Points to Member process template and its components. Also, understand how you can use the template to create loyalty program processes based on your requirements and execute the processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

## What Does the Template Contain?

The template contains a rule and set of parameters. The Credit Points to Members rule has only one rule step: Credit Points. The parameters store values that the rule uses to credit points.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10246e85">Rule Step Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10246e88">What Does the Rule Step Do?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10246e91">Parameters used in the Step</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10246e94">What Does the Parameter Do?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10246e97">Examples of Customization</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Rule Step Name" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d10246e85 ">Credit Points to Members</td>

            <td data-label="What Does the Rule Step Do?" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d10246e88 ">Accrues and credits points to the Loyalty Program Member associated with
              the transaction journal based on the details provided in the input parameters.</td>

            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d10246e91 ">CurrencyName</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d10246e94 ">The input parameter stores the loyalty program currency in which points are credited
              to the member for their transactions.</td>

            <td data-label="Examples of Customization" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d10246e97 ">If you have multiple currencies such as Non-Qualifying Points and
              Qualifying Points and when you want to credit points calculated in external systems, you can
              clone the template and select the currency to credit. This creates a separate API for each
              currency. In the payload for the API, you can specify the precalculated points from external
              system to be credited to the member’s points balance in Loyalty Management.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d10246e91 ">PointsToCredit</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d10246e94 ">The input parameter stores the number of points to be credited to the member.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d10246e91 ">PointsCredited</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d10246e94 ">The output parameter stores the number of points credited to the member.</td>

          </tr>
        </tbody>
      </table>

## How Can You Execute the Processes Created Using the Credit Points to Members Process Template?

Loyalty Management provides a Business API to execute processes created by cloning loyalty program process templates. The [CreditPointsToMember API](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_credit_points_to_members.htm) can be integrated with an external system to ensure that it’s executed when a member accrues precalculated points in an external system. If members accrues points on your ecommerce site, integrate the site with the API when members’ accrue points.

In the API, you must specify these values before executing the API for your cloned process:

- In the API endpoint, specify the API name of your cloned process.
- In the API request, specify the values for the parameters that are used in the Credit Points rule.
    
    You must specify the CurrencyName and Points to Credit for the Loyalty Program Member .

When you execute the API, it runs the loyalty program process and updates the Points Balance using the values provided in the API request.

## Examples of How You Can Use the Template

You can clone and extend the template based on your requirements. Here are a few ways you can use the template:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10246e194">Use Case</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10246e197">How to Achieve the Use Case?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d10246e194 ">A loyalty program has Reward Points as Non-Qualified Points and Tier Points as
              Qualified Points. The Loyalty Program Admin wants to create separate APIs for crediting
              Reward Points and Tier Points.</td>

            <td data-label="How to Achieve the Use Case?" class="slds-cell-wrap" style="vertical-align:top;" headers="d10246e197 ">
              <p>From the cloned process, go to the Credit Points rule and select the Currency as
                Reward Points.</p>
              <ul>
                <li>Clone the template.</li>
                <li>Select Reward Points as currency and specify the rule start date.</li>
                <li>When executing the API, specify the externally calculated points as an input to ensure
                  that the exact number of points are credited to the member.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>