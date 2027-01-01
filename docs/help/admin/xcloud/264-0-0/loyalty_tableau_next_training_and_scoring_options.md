---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3013488faf0e5fe2ad422f16083ce5ed0675dd48e86aef775e6773ee77f03e9b
title: Training and Scoring Options for Engagement Prediction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_tableau_next_training_and_scoring_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_tableau_next_training_and_scoring_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb772e7fb60ce7e09fa9150c813dc3b745368e64eb3834ef3fb5545809a5deb6
description: When creating a Scoring Framework template configuration for calculating engagement scores, configure options to set up data, define model parameters, and configure debug settings.
products:
  - Loyalty Management
release: "264"
---
# Training and Scoring Options for Engagement Prediction

When creating a Scoring Framework template configuration for calculating engagement scores, configure options to set up data, define model parameters, and configure debug settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management and Data Cloud</td></tr></tbody></table>

## Set Up Data for Training and Scoring

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39631e75">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39631e78">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e75 ">Select Data Space</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e78 ">Select the dataspace containing the required Data Model Object (DMO) for setting up
              your scoring model.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e75 ">Select Loyalty Program</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e78 ">Select the loyalty program to scope training and scoring data.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e75 ">Define Inactivity Window</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e78 ">Set the inactivity period in months. Members with no transactions during this period
              are labeled inactive.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e75 ">Define Training Period</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e78 ">Select how many months of historical transaction data the model must train on. The
              default value is 12 months.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e75 ">Select Member Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e78 ">Select the member statuses to include in training and scoring.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e75 ">Select Engagement Types (Optional)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e78 ">Select the journal subtypes to include in training and scoring. If you don’t select
              any engagement types, all the journal subtypes are used.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e75 ">Select Non-Qualifying Currency (Optional)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e78 ">
              <p>Select the non-qualifying currency used to aggregate points for training and scoring.</p>
              <p style="margin-bottom:0;">If a currency isn’t selected, the system uses the program's primary currency by default.
                If the primary currency doesn't exist, the system uses a random currency. If your program
                doesn’t have a primary currency, we recommend selecting a currency manually.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e75 ">Select Loyalty Tier Group (Optional)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e78 ">
              <p>Select the loyalty tier group used to scope tier features during training and
                scoring.</p>
              <p style="margin-bottom:0;">If a tier group isn’t selected, the system uses the program's primary tier group by
                default. If a primary tier group doesn’t exist, the system uses a random tier group. If
                your program doesn’t have a primary tier group, we recommend selecting a tier group
                manually.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e75 ">CSAT Question (Optional)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e78 ">
              <p style="margin-bottom:0;">Select a Customer Satisfaction (CSAT) question that you want to use for training
                and scoring.</p>
              <p style="margin-bottom:0;">You can use this setting only when Salesforce Surveys is enabled in your
                org.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e75 ">Select Channel</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39631e78 ">Select specific Transaction Journal channels to calculate features for model training
              and scoring.</td>

          </tr>
        </tbody>
      </table>

## Define Target Variable and Features, and Filter Your Training and Scoring Datasets

Select features that act as inputs for training and scoring. Choose the fields that best align with your business use case.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important Select CSAT and survey features only if the Survey data model object is configured.

## Configure Debug Settings

Turn on Save Assets to retain app assets even if the installation fails. These assets are useful for troubleshooting.