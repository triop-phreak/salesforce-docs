---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cbeda5b55540e8190c1c67d40eebacfc3e6d79914bd3f6a86c961f1b2b87a0d
title: Create Warranty Terms in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_warrantycreate_warranty_terms_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_warrantycreate_warranty_terms_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 800d4b146cb2ece229a7d9daa6b9626bba092be4c24aee8737b5499f6b378b49
description: Define warranty terms to specify the eligibility requirements and the entitlements you provide to rectify issues with products. Specify the labor, parts, expenses, and exchange options covered under the warranty term.
products:
  - Automotive
release: "264"
---
# Create Warranty Terms in Automotive Cloud

Define warranty terms to specify the eligibility requirements and the entitlements you provide to rectify issues with products. Specify the labor, parts, expenses, and exchange options covered under the warranty term.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d144407e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144407e63 ">To create warranty terms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d144407e63 ">Warranty Lifecycle Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Warranty Terms**.
2. Click **New**.
3. Enter a name.
4. Select **Active**.
5. For Effective Start Date, select **Install Date**, **Manufacture Date**, or **Purchase Date**.
6. For Warranty Unit Of Time, select **Days**, **Months**, **Weeks**, or **Years**.
7. Enter the warranty duration.
8. Select a price book.
9. Select a unit of measure for usage covered.
10. Enter a value for usage covered.
11. For Labor Covered Unit Of Time, select **Days**, **Months**, **Weeks**, or **Years**.
12. For Expenses Covered Unit Of Time, select **Days**, **Months**, **Weeks**, or **Years**.
13. For Parts Covered Unit Of Time, select **Days**, **Months**, **Weeks**, or **Years**.
14. Enter a value for labor covered.
15. Enter a value for expenses covered.
16. Enter a value for parts covered.
17. Enter the description of exclusions associated with this warranty.
18. To indicate whether the warranty term can be transferred to a new owner, select **Transferable**.
19. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

The warranty manager at Neo Motors, a manufacturer, defines a warranty term to cover their Neo Engine S95 product. She specifies the following details:

- Warranty Term Name: Neo Engine S95 Standard Warranty
- Active: True
- Warranty Duration: 12
- Effective Start Date: Install Date
- Warranty Unit of Time: Months
- Price Book: USA Dealers Price Book
- Usage Covered: 2000
- Usage Covered Unit of Measure: Hours
- Warranty Type: Standard
- Exchange Type: Return Exchange
- Transferable: True
- Labor Covered: 70%
- Labor Covered Duration: 24
- Labor Covered Unit of Time: Months
- Expenses Covered: 50%