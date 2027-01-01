---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5f04fb0771b84be10860aa48f9f28c10e7be2de95b9589f06b0dd25f4706288
title: Interaction Summaries Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_interaction_summaries_editions_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summaries_editions_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da3abf7834f788d5c2cade45b5a414d70fcb211d4bd3744add7787a3499dd560
description: Review the supported editions and permissions for Interaction Summaries. Then learn about how your product handles permissions and how to assign them.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Interaction Summaries Editions and Permissions

Review the supported editions and permissions for Interaction Summaries. Then learn about how your product handles permissions and how to assign them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Financial Services Cloud: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Required Interaction Summaries Permissions

To use Interaction Summaries, Salesforce admins and users need one of these permission sets. Typically, a Salesforce admin assigns a permission set that includes this user permission. Because the feature is included in multiple products, the products and licenses in your org determine which permission set is available.

These permission sets provide full access to the Interaction Summaries feature and the associated objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2065e81">PRODUCT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2065e84">PERMISSION SET</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="PRODUCT" class="slds-cell-wrap" style="vertical-align:top;" headers="d2065e81 ">Financial Services Cloud</td>

            <td data-label="PERMISSION SET" class="slds-cell-wrap" style="vertical-align:top;" headers="d2065e84 ">
              <p>FSC Insurance</p>
              <p>OR</p>
              <p style="margin-bottom:0;">FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

## Other Required Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Type of Permission</td><td class="slds-cell-wrap" style="vertical-align:top;">Name of Permission</td><td class="slds-cell-wrap" style="vertical-align:top;">Note</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Permission Set</td><td class="slds-cell-wrap" style="vertical-align:top;">Compliant Data Sharing Manager</td><td class="slds-cell-wrap" style="vertical-align:top;">To access participant management and advanced configuration for compliant data sharing</td></tr></tbody></table>

## Customizing Permissions

If you customize Interaction Summaries, such as adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the Interaction Summaries permission in addition to your custom permission sets. This approach ensures that you always have the latest default permissions and is an alternative to cloning permission sets.