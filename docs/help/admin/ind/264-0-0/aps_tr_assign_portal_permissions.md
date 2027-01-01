---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75040b6f961314ed790e60171df35217723401ab91753aa15c97bcbb82addf1e
title: Assign Permissions to Taxpayer Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_tr_assign_portal_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_tr_assign_portal_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c55b6b1e64cf938831ca11f383c4f09a30620174fe45e976ab0d9a2d6c29aed
description: Assign the permission set license and permission sets that taxpayer community users need to access the taxpayer portal.
products:
  - Public Sector
release: "264"
---
# Assign Permissions to Taxpayer Portal Users

Assign the permission set license and permission sets that taxpayer community users need to access the taxpayer portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10426e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10426e60 ">To assign permission sets and groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10426e60 ">Manage Profiles and permission sets AND Assign permission sets</td>

          </tr>
        </tbody>
      </table>

Before you assign permissions, create the taxpayer portal site. See [Create the Taxpayer Portal Site](https://help.salesforce.com/s/articleView?id=ind.aps_tr_configure_taxpayer_portal.htm&release=264.0.0&type=5 "Create an Experience Cloud site by using the Public Sector Tax and Revenue Portal template."). Also, create the Account, Contact, and Identity Document records for each user first. See [Register Taxpayer Portal Users](https://help.salesforce.com/s/articleView?id=ind.aps_tr_register_portal_users.htm&release=264.0.0&type=5 "Onboard taxpayers with a bulk upload or a registration page, and store each taxpayer's identification number and identification type on an Identity Document record.").

Each taxpayer portal user needs a permission set license and two permission sets to access the portal and interact with the Agentforce agent. Assign these permissions to users individually or through your org's user provisioning process.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a portal user.
3. In the Permission Set License Assignments section, click **Edit Assignments**.
4. Assign **PublicSectorTaxRevenueCmtyPsl**, and then click **Save**.
5. In the Permission Set Assignments section, click **Edit Assignments**.
6. Assign these permission sets, and then click **Save**.
    - **Prompt Template User**. Required for AI-powered features in the portal.
    - **Public Sector Tax and Revenue for Community Users**. Grants access to the taxpayer portal and its data.
    - **Agentforce for Public Sector Community**. Grants access to the Tax and Revenue Advocate agent.
7. Give the community permission set access to the Tax and Revenue data space in Data 360.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Select **Public Sector Tax and Revenue for Community Users**.
    3. Click **Data Cloud Data Space Management**, click **Edit**, select the tax data space, and then click **Save**.