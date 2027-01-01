---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6951e4cfc4c214c4f05226efb285baa9a887a903fabcec66696a0e9bf8cf2933
title: Log Out of Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_concept_log_out_of_sfdx.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_log_out_of_sfdx.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 504e215ca92db9b7d1cca889a0410b9ffaceb0ba7796f37a4d4d31c304bae55d
description: After deploying the reports, dashboards, and batches that you need, you can log out of your org.
products:
  - Consumer Goods
release: "264"
---
# Log Out of Your Org

After deploying the reports, dashboards, and batches that you need, you can log out of your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Use this command to log out your org:

```
sf org logout --target-org <username/alias>
```