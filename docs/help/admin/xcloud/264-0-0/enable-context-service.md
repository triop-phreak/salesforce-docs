---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98b66f042482666f65261e2aa903bbc2fcdc8d338a332c760502ff2f0940f31f
title: Enable Context Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/enable-context-service.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.enable-context-service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3da7646aba90be2e4b821c92c2c507c1bf3523f56d2135c9bfa24e41d4b4abbc
description: Simplify the sharing and consumption of business application data by using Context Service. Context Service is a general module that connects applications and procedures. It makes it easy to find and use data across different industry clouds at every step of the process.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Enable Context Service

Simplify the sharing and consumption of business application data by using Context Service. Context Service is a general module that connects applications and procedures. It makes it easy to find and use data across different industry clouds at every step of the process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25614e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25614e72 ">To create context definitions: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25614e72 ">Context Service Admin</td>

          </tr>
        </tbody>
      </table>

1. To turn on Context Service, go to Setup and in the Quick Find box, enter Context Service, and then select **Context Service Settings**.
2. Turn on **Context Definitions**.

- **[Price Protection Execution Context Definition](https://help.salesforce.com/s/articleView?id=xcloud.chrm-pp-contextdef.htm&release=264.0.0&type=5)**  
    The PriceProtectionExecContext definition allows for the execution of Price Protection rules, ensuring integration between Price Protection Executions (PPE), Price Protection Execution Line Items (PPELI), Price Protection Claims, and Rebate Claims.