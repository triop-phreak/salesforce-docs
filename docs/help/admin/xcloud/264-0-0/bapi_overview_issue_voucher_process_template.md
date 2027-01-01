---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c039fd557e7853fc627cfc088f6d0ba9c78d89b27122ac5eea943a48abec4ee8
title: Overview of the Issue Voucher Process Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/bapi_overview_issue_voucher_process_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.bapi_overview_issue_voucher_process_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33b1a30d9efdc2391ad8618f2a5c496f5e94ab4dbdce72a5c3c455d329f6b5ef
description: Learn about the Issue Voucher process template and its components. Also, understand how you can use the template to create a loyalty program process and execute the process.
products:
  - Loyalty Management
release: "264"
---
# Overview of the Issue Voucher Process Template

Learn about the Issue Voucher process template and its components. Also, understand how you can use the template to create a loyalty program process and execute the process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

## What Does the Template Contain?

The template contains a rule and set of parameters. The Issue Voucher rule has only one rule step to issue vouchers to loyalty program members or contacts based on the input parameters. The parameters stores parameter values that the rule uses to issue vouchers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66314e82">Rule Step Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66314e85">What Does the Rule Step Do?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66314e88">Parameters used in the Step</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66314e91">What Does the Parameter Do?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Rule Step Name" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d66314e82 ">Issue Voucher</td>

            <td data-label="What Does the Rule Step Do?" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d66314e85 ">Issues vouchers to loyalty program members or contacts based on the input
              parameters.</td>

            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d66314e88 ">VoucherDefinitionName</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d66314e91 ">The input parameter stores the name of the voucher definition.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d66314e88 ">VoucherCode</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d66314e91 ">The input parameter stores the code of the voucher.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d66314e88 ">VoucherEffectiveDate</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d66314e91 ">The input parameter stores the date when the member can start redeeming the
              voucher.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d66314e88 ">VoucherExpirationDate</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d66314e91 ">The input parameter stores the date on which the voucher expires.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d66314e88 ">VoucherFaceValue</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d66314e91 ">The input parameter stores the value of a Fixed-Value type voucher.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d66314e88 ">VoucherDiscountPercentage</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d66314e91 ">The input parameter stores the discount percentage of a Discount Percentage type
              voucher.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d66314e88 ">Notes</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d66314e91 ">The input parameter stores the comments for issuing the voucher.</td>

          </tr>
        </tbody>
      </table>

## How Can You Execute the Processes Created Using the Issue Voucher Process Template?

Loyalty Management provides a Business API to execute processes created by cloning loyalty program process templates. You can integrate the external system and Loyalty Management with the [Issue Voucher API](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_issue_voucher.htm) by executing it as per the input parameters.

- The API is executed when you want to issue vouchers to your loyalty members and contacts.
- The voucher definition, voucher code, and other details are provided in the API request.

In the API, you must specify these values to execute the API for your cloned process:

- In the API endpoint, specify the API name of your cloned process.
- In the API request, specify the values for the parameters that are used in the Issue Voucher rule.
    
    You must specify the voucher definition and voucher code and other details to issue vouchers.

When you execute the API, it runs the loyalty program process and the process issues voucher using the value provided in the API request.

## Example of How You Can Use the Template

You can clone and extend the template based on your requirements. Here’s a way you can use the template:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66314e233">Use Case</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66314e236">How to Achieve the Use Case?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d66314e233 ">
              <p>You want to define and issue vouchers from different departments of an organization.
                When these vouchers are managed in external systems, each department can have a specific use
                of vouchers. For example: </p>
              <ul>
                <li>Marketing manages event or access voucher. </li>
                <li>Operations manages free delivery vouchers.</li>
              </ul>
              <p style="margin-bottom:0;">These vouchers are issued from different systems. You may want to customize the issue
                of vouchers.</p>
            </td>

            <td data-label="How to Achieve the Use Case?" class="slds-cell-wrap" style="vertical-align:top;" headers="d66314e236 ">
              <p>To issue different vouchers from different systems, you can create a separate clone of
                the API for each department. For example:</p>
              <ul>
                <li>Issue Voucher API for Marketing Event</li>
                <li>Issue Voucher API for Operations Free Delivery</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>