---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21b36b04323612604cac0d5d29a3f32763bc86d16b596e8c606c34aa7c00129a
title: Configure Fulfillment Step Retries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_configure_fulfillment_step_retries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_configure_fulfillment_step_retries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b15c0afa534fa36e1d9fc9c55fe057d6d05a8ce4d4d152cd99cda9b37a60f7f1
description: Specify the number of times a failed fulfillment step tries again after failing, and how long it waits before each retry. You can even stagger the time between retries, so that, for example, it retries right away, then again in five minutes, and again in 20 minutes.
products:
  - Revenue Cloud
release: "264"
---
# Configure Fulfillment Step Retries

Specify the number of times a failed fulfillment step tries again after failing, and how long it waits before each retry. You can even stagger the time between retries, so that, for example, it retries right away, then again in five minutes, and again in 20 minutes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40728e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40728e63 ">To configure fulfillment step retries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40728e63 ">System Administrator Profile</td>

          </tr>
        </tbody>
      </table>

When steps such as callouts and auto tasks fail because a system is down, it wastes resources to immediately try again only to fail again. Fulfillment designers can schedule steps to wait before retrying. For example, they can schedule a retry every five minutes, or stagger the retries so that each retry waits longer than the one before it.

1. From Setup, in the Quick Find box, enter Fallout and SLA Settings, and select it.
2. In the Fallout section, click **Configure**.
3. Do one of these things:
    - To create a rule, click **New**.
    - To edit a rule that you've already created, create a list view to see the rules, then click the rule that you want to edit.
4. From Retry Policy, select the retry policy for the fulfillment process to follow when a step fails.
    - Immediate: The step immediately tries again, up to the number of times specified in the Retries Allowed field.
    - Monotonous: The step tries again at the intervals set in the Retry Intervals field, up to the number of times specified in the Retries Allowed field.
    - Staggered: The step tries again at the intervals set in the Retry Intervals field. It retries once for each interval that's specified. For example, if you set 10,15,40, then the step retries after 10 minutes, again after another 15 minutes, and then after another 40 minutes before moving to the Fatally Failed state.
5. In Retries Allowed, enter the number of times that the step retries before either succeeding or moving to the Fatally Failed state.
    
    Leave this field blank for the Staggered policy.
6. In Retry Intervals, enter the time in minutes to wait before the step retries after failing.
    
    Leave this field blank for the Immediate policy.