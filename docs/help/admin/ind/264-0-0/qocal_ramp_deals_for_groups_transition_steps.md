---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac2a8724441189d78daa54af5dc1c3333712d7a11f2f3d37b91fbfc6a43500c4
title: Transition from Ramp Deals for Lines to Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_ramp_deals_for_groups_transition_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deals_for_groups_transition_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 012c8f06b76abbb25dd4c800997d67a4fb248ab23df6cee9c7b388cf315124e5
description: If you're moving from ramp deals for lines to ramp deals for groups, follow these steps.
products:
  - Revenue Cloud
release: "264"
---
# Transition from Ramp Deals for Lines to Groups

If you're moving from ramp deals for lines to ramp deals for groups, follow these steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100486e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100486e79 ">To turn off Ramp Deals for Lines in Quotes and Orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100486e79 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100486e79 ">To turn on Ramp Deals for Groups in Quotes and Orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100486e79 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Before transitioning, delete ramped lines from all in-progress quotes and orders.
2. In Revenue Settings, turn on Ramp Deals for Groups in Quotes and Orders.
3. Work with your users to recreate ramp deals for the deleted lines that use the groups' approach.
4. Update all in-progress transactions, then turn off Ramp Deals for Lines in Quotes and Orders.

By default, you can amend assets originally created for ramp deals for lines by using the capabilities provided by ramp deals for groups.