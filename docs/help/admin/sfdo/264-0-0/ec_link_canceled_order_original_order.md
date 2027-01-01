---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6cfd8214ff2fa05b0963dc853fd7c1a3321549fd1feec4113619a6b4e1abc89
title: Link a Canceled Order to the Original Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_link_canceled_order_original_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_link_canceled_order_original_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46b21983fcf0b6f0199f9f303e1ff51b0499e819b9e6bdf5ab2e906e195b3d83
description: Use the Link Canceled Order to Original Order invocable action in a flow to connect a canceled order with its original order.
products:
  - Education
release: "264"
---
# Link a Canceled Order to the Original Order

Use the Link Canceled Order to Original Order invocable action in a flow to connect a canceled order with its original order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud, <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;language=en_US&amp;type=5#revenue_licenses_areas_and_features__billing_features_by_license" target="_blank">Revenue Cloud Advanced, and the Revenue Cloud Billing licenses</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d147178e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147178e76 ">To set up an invocable action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147178e76 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>Billing Operations User permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Payment Operations User permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147178e76 ">To open, edit, create, activate or deactivate a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147178e76 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

[Build a flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&language=en_US) to incorporate the Link Canceled Order to Original Order invocable action into your org's workflow. Run the flow to link a canceled order to the original order to enable refund processing.