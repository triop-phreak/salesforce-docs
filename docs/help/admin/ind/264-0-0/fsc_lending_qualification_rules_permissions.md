---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e941aba1d662f3930c24480eb4e3f08f7b5bb334400e527b91642fa91b1d8143
title: Assign Permissions for Digital Origination for Lending Qualification Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_qualification_rules_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_qualification_rules_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b27fdcdd9cb648ad29d24999ea5912b778fd6c70f4cd9ec9b5f089d9d9dd200a
description: Assign Product Discovery Admin, Rule Engine Designer, and Product Catalog Management Designer permission sets to the users who set up qualification rules.
products:
  - Financial Services
release: "264"
---
# Assign Permissions for Digital Origination for Lending Qualification Rules

Assign Product Discovery Admin, Rule Engine Designer, and Product Catalog Management Designer permission sets to the users who set up qualification rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d200887e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200887e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200887e69 ">
              <p style="margin-bottom:0;" dir="ltr">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200887e69 ">To configure qualification rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200887e69 ">
              <p>Product Catalog Management Designer permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Rule Engine Designer permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200887e69 ">To run qualification rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200887e69 ">Product Catalog Management Viewer permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**
2. Click the **Product Catalog Management Designer** permission set.
3. Click **Manage Assignments**, and then click **Add Assignments**.
4. Select the checkbox for each user who the features, and then click **Assign**.
5. Complete the steps for Rule Engine Designer permission set.

#### See Also

- [_Salesforce Help_: Product Discovery Setup](https://help.salesforce.com/s/articleView?id=ind.qocal_product_discovery_setup.htm&type=5&language=en_US)