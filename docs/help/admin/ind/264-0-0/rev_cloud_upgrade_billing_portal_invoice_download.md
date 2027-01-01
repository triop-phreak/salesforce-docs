---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d20b6693143db3ccf8a67e41506b151304b9fb90e6dc6fc572f0d741830a9d2b
title: Invoice Download in the Self-Service Billing Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_billing_portal_invoice_download.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_billing_portal_invoice_download.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60a597fea54063461ce77f97be16d3f425e46ddfbd1868de093e9c77d2acc10d
description: In Winter '27, add community users to the DocGen Document Template Library so that they can download invoice PDF documents in the Self-Service Billing Portal.
products:
  - Revenue Cloud
release: "264"
---
# Invoice Download in the Self-Service Billing Portal

In Winter '27, add community users to the DocGen Document Template Library so that they can download invoice PDF documents in the Self-Service Billing Portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199337e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199337e73 ">To add members to the DocGen Document Template Library:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199337e73 ">
              <p style="margin-bottom:0;">Billing Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Files**.
2. Click **Libraries**.
3. Open the DocGen Document Template Library.
4. Click **Manage Members**.
5. Add a community user or a public group, and select **Viewer** as the access level.
    1. To add a community user, select **People**, search for the user, and add them.
    2. To add a public group, select **Public Groups**, search for the group, and add it.
        
        To create a public group, see [Create Public Groups](https://help.salesforce.com/s/articleView?id=platform.ls_create_public_groups.htm&language=en_US).

When the community user clicks **Download**, Billing generates the invoice document and the download completes.