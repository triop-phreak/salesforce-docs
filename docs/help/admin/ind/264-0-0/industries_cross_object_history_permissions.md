---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b92081ca9ead5eae5593d2c95e9f123d69fbd24faf5ea7270e9486411aab9437
title: Editions and Permissions for Cross-Object Field History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_cross_object_history_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_cross_object_history_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46e2d63ca904b3b02f01b86176d2e83e479b3629bef3c7104cb40e123c279017
description: Review the supported products, editions, and permissions for Cross-Object Field History. Then learn how your product handles permissions and how to assign them.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Editions and Permissions for Cross-Object Field History

Review the supported products, editions, and permissions for Cross-Object Field History. Then learn how your product handles permissions and how to assign them.

### Required Editions

## User Interface

Cross-Object Field History is available in Lightning Experience.

## Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Financial Services Cloud.</td></tr></tbody></table>

## Required Permissions

To use Cross-Object Field History, Salesforce admins and users need the Access Actionable Relationship Center and Cross-Object Field History User permissions. Typically, a Salesforce admin assigns a permission set that includes these permissions.

Some products provide different permission sets or permission set groups.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.052631578947366%">
          <col style="width:36.84210526315789%">
          <col style="width:42.10526315789473%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210e98">Product</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210e101">Permission Set or Permission Set Group</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210e104">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d210e98 ">Financial Services Cloud</td>

            <td data-label="Permission Set or Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d210e101 ">
              <ul>
                <li>Financial Services Cloud Sales</li>

                <li>Financial Services Cloud Comprehensive</li>

                <li>Financial Services Cloud Extension</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d210e104 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Customizing Permissions

You can customize this feature, for instance, by adding fields and creating a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets. This approach ensures users always have the latest default permissions, and is an alternative to cloning permission sets.