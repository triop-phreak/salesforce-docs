---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 760e700c7e0fc2a88f2c5274a6cb9550da1ad7eb1a7c075fadd0605726bf7a21
title: Mask Number in Outbound Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_mask_number.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_mask_number.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43705409791ad415ea5741dcb6a6da27cf956829ed1a80ead6c5d780cb13e6c2
description: Prevent your organization's phone number from being displayed to customers on outbound calls. When you mask the number, call recipients see Private or Anonymous instead of your company's number. Use this to meet privacy regulations and protect the identity of service reps in sensitive roles, such as HR, Legal, or Debt Collections.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Mask Number in Outbound Calls

Prevent your organization's phone number from being displayed to customers on outbound calls. When you mask the number, call recipients see Private or Anonymous instead of your company's number. Use this to meet privacy regulations and protect the identity of service reps in sensitive roles, such as HR, Legal, or Debt Collections.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d151613e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151613e65 ">To set up a trunk:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151613e65 ">
              <p>Agentforce Contact Center Admin (Salesforce Voice) permission set</p>
              <p style="margin-bottom:0;">Learn how to view <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&amp;language=en_US" target="_blank">permissions in this permission set</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

When you turn on number masking, all outbound calls from your org won’t display the number.

1. From Setup, use Quick Find to go to **Communication Channels**.
2. In the Numbers tab, search for the 10-digit long code or toll-free number you want to mask.
3. Click the number to open its details.
4. From Outbound Call Settings, turn on **Mask Outbound Number**.