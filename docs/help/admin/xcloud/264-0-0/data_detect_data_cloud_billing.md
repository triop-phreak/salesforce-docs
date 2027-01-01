---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29343bcc8abb7e63d9eb5b5b4566fbe0668cbf6dd9997a4bd00f282b7827a576
title: Billing Considerations for Scanning Data 360 with Data Detect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_data_cloud_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_data_cloud_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a9b16d2e734cf55e41c96fcc369df917e70db30e7a7b9cce202bfd2dd785a51
description: Use of Data Detect impacts the consumption of credits used for billing in these Data 360 usage types.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Billing Considerations for Scanning Data 360 with Data Detect

Use of Data Detect impacts the consumption of credits used for billing in these Data 360 usage types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180440e79">Digital Wallet Card</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180440e82">Usage Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180440e85">Usage Type Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d180440e79 ">Data Services</td>

          <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180440e82 ">Data Queries</td>

          <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d180440e85 ">
            <p>Usage is calculated based on the number of records processed. </p>
            <p style="margin-bottom:0;">The count of
              records processed depends on the structure of a query as well as other related
              factors such as the total number of records in the objects being
              queried.</p>
          </td>

        </tr>
      </tbody>
    </table>

For more information on how Data 360 usage is billed, refer to your contract or contact your account executive.