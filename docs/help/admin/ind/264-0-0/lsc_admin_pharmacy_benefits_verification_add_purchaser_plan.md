---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 728bb673766c62d9c6ac38c52cbaba766f899b9dc3f85d18a3020ba91a69294d
title: Add a Purchaser Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_add_purchaser_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_purchaser_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1e967d9dc9b18efb091f49f28b7c6ccd69aa180fa08dc7072ac014d1db73c3f
description: Create a payer plan that a purchaser makes available to its members and the dependents of the members.
products:
  - Life Sciences
release: "264"
---
# Add a Purchaser Plan

Create a payer plan that a purchaser makes available to its members and the dependents of the members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31945e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31945e66 ">To create purchaser plan records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31945e66 ">
              <p>Health Cloud Starter (for Life Sciences Cloud) permission set </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Health Cloud Foundation (for Health Cloud) permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you create purchaser plans, create business account records for payers.

1. From the App Launcher, find and select **Purchaser Plans**.
2. Click **New**.
3. Enter a name for the purchaser plan.
4. In Payer, select the business account record of the payor.
5. Save your changes.