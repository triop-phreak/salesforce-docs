---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b23e3c2d9e425aba1285782fc4bbffcbdb91903b748793d58591ee9b559433eb
title: Configure Transaction Generation for Policy Lifecycle Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_configure_transaction_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_configure_transaction_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7a5fd49097dca493f4773206146663933542d0882c21c5b025b6db465275851
description: Enable or disable transaction and transaction-detail (breakdown) generation for policy lifecycle events.
products:
  - Insurance
release: "264"
---
# Configure Transaction Generation for Policy Lifecycle Events

Enable or disable transaction and transaction-detail (breakdown) generation for policy lifecycle events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d417186e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d417186e70 ">To configure transaction generation for policy lifecycle events:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d417186e70 ">Context Service Runtime, FSC Insurance, Insurance Brokerage Foundation Insurance
              Brokerage Policy Management, Insurance Brokerage Policy Management User Advanced, and
              Salesforce Pricing Run Time User </td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Brokerage**.
2. Select **Policy Management** and then select **Policy Lifecycle**.
3. Turn on or off **Generate Insurance Policy Transactions** to generate or not generate policy transactions for policy lifecycle events.
4. Turn on or off **Generate Insurance Policy Transaction Details** to generate policy transaction details for policy lifecycle events.
    
    To turn on Generate Insurance Policy Transaction Details, Generate Insurance Policy Transactions must be enabled.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note After enabling transaction details, don’t disable the setting. Turning it off can prevent agency billing from processing policy events correctly, resulting in inaccurate or inconsistent billing.