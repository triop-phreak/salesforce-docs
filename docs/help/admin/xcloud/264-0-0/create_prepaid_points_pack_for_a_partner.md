---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42a5265f9c9e2c2d25df114f6889de203e7b05816b4b0dccb2ba36327a1ac242
title: Create Prepaid Points Pack for a Partner
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_prepaid_points_pack_for_a_partner.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_prepaid_points_pack_for_a_partner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec63b95f772232f7c67cb1f6f2910c11083a8bd1266b8d7d0d3fc5b08213feb7
description: Partners who opt for prepaid billing purchase points from the loyalty program in packs. These points are added to the partner’s purchased points. When a member accrues points for a partner transaction, points are deducted from the partner’s purchased points. Points from the earliest purchased pack are deducted first. If the earlier pack doesn’t have the required points for a transaction, then the points are deducted from the succeeding pack.
products:
  - Loyalty Management
release: "264"
---
# Create Prepaid Points Pack for a Partner

Partners who opt for prepaid billing purchase points from the loyalty program in packs. These points are added to the partner’s purchased points. When a member accrues points for a partner transaction, points are deducted from the partner’s purchased points. Points from the earliest purchased pack are deducted first. If the earlier pack doesn’t have the required points for a transaction, then the points are deducted from the succeeding pack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty Management Plus or the Loyalty Management - Advanced license enabled</td></tr></tbody></table>

1. On the Loyalty Management app, go to a Loyalty Program Partner record.
2. On the Loyalty Program Partner Prepaid Packs related list, click **New**.
3. Specify values for these fields:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64753e97">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64753e100">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d64753e97 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64753e100 ">Name of the points pack.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d64753e97 ">Loyalty Program Partner</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64753e100 ">The partner's name. The name auto-populates from the related list of the partner's
                  record.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d64753e97 ">Purchase Date</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64753e100 ">The date when the pack was purchased.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d64753e97 ">End Date</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64753e100 ">The date after which the remaining points in the pack are no longer
                  available.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d64753e97 ">Purchased Points</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64753e100 ">The number of points that are added to the partner’s Purchased Points field.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d64753e97 ">Order</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64753e100 ">
                  <p>The order record of the purchased pack. </p>
                  <p style="margin-bottom:0;">The field can be used for integrations
                    between Loyalty Management with Salesforce Order Management.</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Save your changes.

The pack points are added to the partner's purchased points. You may want to check it out.