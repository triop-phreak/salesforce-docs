---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd7c2b1c90132a5035e063ba0d2a21b80a8040f4546cfde9bb4c33f42790749c
title: "Subagent: Automotive Warranty Claims Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_auto_warranty_claims_mgmt_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_auto_warranty_claims_mgmt_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4902c5b37ee10afd068823d81c97001fcbbdd1c642e7616d5277656347320547
description: Customers or partners can use the Automotive Warranty Claims Management subagent from an Experience Cloud site to summarize submitted warranty claims, check the status of their claims, and validate the warranty information of their vehicles, assets, or parts.
products:
  - Automotive
release: "264"
---
# Subagent: Automotive Warranty Claims Management

Customers or partners can use the Automotive Warranty Claims Management subagent from an Experience Cloud site to summarize submitted warranty claims, check the status of their claims, and validate the warranty information of their vehicles, assets, or parts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">AutomotiveWarrantyClaimsManagement</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>​Get Warranty Claims for Account</li>

                <li>​​Send Email to Contacts</li>

                <li>​Get Warranty Related Record Summary​​</li>

                <li>​Check Asset For Warranty​​</li>

                <li>​Search Customer Accounts​​</li>

                <li>Check Coverage for Parts</li>

                <li>Get Account Vehicles with Extended Parameters</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- “Summarize this warranty record”
- “Show vehicles for the Neogen account with a VIN ending with 999. Check if this vehicle is under warranty coverage"