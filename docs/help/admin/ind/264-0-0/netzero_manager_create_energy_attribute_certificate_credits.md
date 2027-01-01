---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6c76eabac5a3fb5f3a5004881cf659e151a2ae775f6a22a054f9a61cb873f64
title: Record an Energy Attribute Certificate Credit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_energy_attribute_certificate_credits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_energy_attribute_certificate_credits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 686fd63c43e29d47dd41de098f0655407d58dc5a1a7d98351b695f80131b7f68
description: Create a record for an energy attribute certificate credit to store information about the purchase and its status. When you allocate an energy attribute certificate, Net Zero Cloud updates the remaining available credits.
products:
  - Net Zero
release: "264"
---
# Record an Energy Attribute Certificate Credit

Create a record for an energy attribute certificate credit to store information about the purchase and its status. When you allocate an energy attribute certificate, Net Zero Cloud updates the remaining available credits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Starter or Growth license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4353e75">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4353e75 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4353e75 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p>Net Zero Cloud Admin</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero
                Cloud Light</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Energy Attribute Certificate Credits**.
2. Click **New**.
3. Select an energy attribute certificate purchase.
4. Select whether the energy attribute certificate credit is retired.
    
    You can only allocate retired credits for stationary asset energy use records.
5. Enter the credits that your organization has purchased.
6. Enter information for any optional fields.
7. Save your changes.
8. To store the proof of purchase document, in the Notes & Attachments related list, click **Upload Files**.