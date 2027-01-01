---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2b81aa453df71e16e4147fa7866c33041f3c9f1b11893361e76ef89948b2137
title: Add Work Source for Work Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_work_source_for_work_estimation_lightning_web_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_work_source_for_work_estimation_lightning_web_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af8fedb12a73d5b1fea664ca9355f2ebbd540dda27d1361b3382769eb419c7ac
description: Provides a guided, multi-screen process to select and add various types of work sources to the quote. You can add work sources such as Asset, QLI, Order Product, and Work Type Group to your current Quote.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add Work Source for Work Estimation

Provides a guided, multi-screen process to select and add various types of work sources to the quote. You can add work sources such as Asset, QLI, Order Product, and Work Type Group to your current Quote.

## Input Fields

These are the parameters to configure Quote Work Sources.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Quote ID(Mandatory)</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the Quote ID for work source addition.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enable Loader</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the component shows the spinner when fetching data.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Account ID Input</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the account ID to list valid work sources.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Launch Record ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the ID from which this LWC or the related flow is triggered or launched.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Price Book ID Input</td><td class="slds-cell-wrap" style="vertical-align:top;">Shows the ID to list the valid work sources.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Launch Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Shows the value as ConfigureQuote when launched from Quote for asyn quote edit operations else it shows an empty value.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Co-Relation ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the ID to track produced or consumed events through LMS.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Work Source Load Count</td><td class="slds-cell-wrap" style="vertical-align:top;">Gives the number of records to be shown when you browse a list of specific work sources.</td></tr></tbody></table>

## Output Fields

None

## Published LMS Events and Triggers

These are the events and their trigger condition while configuring Quote Work Sources.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Event Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Trigger Condition</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">showtoast (Operation Type: graphql error, Operation Status: false)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers if an error occurs when fetching these data:</p><a name="aslm_work_source_for_work_estimation_lightning_web_component__ul_gl3_nzm_q2c"><!-- --></a>
              <ul id="aslm_work_source_for_work_estimation_lightning_web_component__ul_gl3_nzm_q2c">
                <li>Existing work sources on the quote. </li>

                <li>Account ID or Price Book ID from the quote. </li>

                <li>Valid Product families of the Product2 sObject for filtering. </li>

                <li>Work sources for selection, such as Assets, Quote Line Items (QLIs), Order Products, or
                  Work Type Groups.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">modalnavigation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event triggers when you click Cancel or Add in the pop-up that appears when you
              try to leave the page.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">createworksource</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event triggers if you create a work source.</td>

          </tr>
        </tbody>
      </table>

## LMS Events Monitored

None