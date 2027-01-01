---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 765ddb40f05d493ebc8f4986cbc2aa389aee8aca02680b47e754a22dad75cc61
title: Enable Manual Approval for Distributed Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_manual_approval.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_manual_approval.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4efab3be1dec2144a4263443bd8b9c1fedbd658095d81a7ba38ff3b8be3b1bdd
description: You can enable manual approval for Marketing Cloud Engagement Distributed Marketing. Bulk sends are also supported in manual approval.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Enable Manual Approval for Distributed Marketing

You can enable manual approval for Marketing Cloud Engagement Distributed Marketing. Bulk sends are also supported in manual approval.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6449e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6449e38 ">To enable manual approval:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6449e38 ">Installed Package | DMAdministrator License and Administrator permission (mcdm_15
              namespace).</td>

          </tr>
        </tbody>
      </table>

1. In the Salesforce App Launcher, find and open **Distributed Marketing Administration**.
2. Navigate to the Compliance and Approvals section
3. Choose an option for Enable Manual Approval.
    
    1. Select **Never** to send through Distributed Marketing without manual approval.
    2. Select **Always** to require approval for all Distributed Marketing sends.
    3. Select **Only when content is modified** to require approval when the business user modifies content. Content is considered modified if it’s different from the content in Marketing Cloud Engagement. Differences include modifications made by defining default values for campaign sends.
    4. Select **Target audience is greater than or equal to** option to require approval when business users target a certain audience size. If you select this option, define a value from 2 to 250.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note Create at least one approval process associated with the MCDM Submission object before you enable manual approval.