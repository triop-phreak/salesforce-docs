---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65fd633aca6a9fc2ca74f438948ed66404ba0a6b33e900cd7121105df58b82ed
title: Configure the Contract Payment Agreements Related List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_pnm_configure_cpa.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_pnm_configure_cpa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ed67864b28a12106708823b80584257799c690d3aa6f13ff06db677863fc10b
description: Add the Contract Payment Agreements related list to Contract record pages so that your contracting specialist can define the payment terms for a contract.
products:
  - Health
release: "264"
---
# Configure the Contract Payment Agreements Related List

Add the Contract Payment Agreements related list to Contract record pages so that your contracting specialist can define the payment terms for a contract.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178095e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178095e66 ">To configure the Contract Payment Agreements related list:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178095e66 ">Create, Read, and Update permission on Contract object</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Provider Network Management is available in Enterprise and Unlimited editions of Health Cloud provisioned with the Health Cloud Provider Network Management Add-On license.

1. From Setup, open the Object Manager, click **Contract**, and then click **Page Layouts**.
2. Click your page layout's name to edit it.
3. Click **Related Lists**.
4. Drag the Contract Payment Agreements to the Related Lists section and save your changes.

No additional configuration is required. The Contract Payment Agreement Terms Lightning component is available on the Contract page by default.