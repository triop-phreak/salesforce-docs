---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3163da08871ef411d7d8ff5dcab69a9fcac3f1ccc19375841e3c5920880b432
title: Create a Permission Set for the Health Cloud CRM Analytics Admin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_wave_admin_permset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_wave_admin_permset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d9ba66592ebb25413fe2373fef8724b0ecc0ea55f555ab4ecca2c5eee974a49
description: After you enable the CRM Analytics Platform permission set license, create a permission set to assign to the Health Cloud CRM Analytics admin user. This permission set enables full access to manage Analytics for Health Cloud.
products:
  - Health
release: "264"
---
# Create a Permission Set for the Health Cloud CRM Analytics Admin

After you enable the CRM Analytics Platform permission set license, create a permission set to assign to the Health Cloud CRM Analytics admin user. This permission set enables full access to manage Analytics for Health Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Permission in the Quick Find box, then select **Permission Sets**.
2. Click **New**.
3. Enter a name for the role, such as Health Cloud CRM Analytics Admin.
4. For License, select **None**.
5. Save your changes.
6. On the Permission Set Overview page, click **System Permissions**.
7. Select **Manage Analytics**.
8. Save your changes.
9. Assign the permission set to admins who manage CRM Analytics.