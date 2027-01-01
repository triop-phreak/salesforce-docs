---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b79974e12ff1e00286a2fcb157cf0025d83188afc20d6da963d7ef979d4bdfc
title: Update Cache Allocation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_allocate_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_allocate_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f08618efb28273c424ea67db36c9070bc72e4198d27201b481eef1b0f869af7f
description: Set up Platform Cache and update cache allocation as necessary to avoid negative system performance.
products:
  - Consumer Goods
release: "264"
---
# Update Cache Allocation

Set up Platform Cache and update cache allocation as necessary to avoid negative system performance.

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

1. From Setup, in the Quick Find box enter Platform Cache, and then select **Platform Cache**.
2. Click **Edit** for AppLimitCache Platform Cache Partition.
3. On the Platform Cache Partition Edit: AppLimitCache page, in the Org Cache Allocation section, enter the Organization value as 5.
4. Save your changes.
5. To update the CGCPS section, click **Edit** for CGCPSSession Platform Cache Partition.
6. On the Platform Cache Partition Edit: CGCPSSession page, in the Session Cache Allocation section, enter the Organization value based on this formula:
    
    Organization capacity in MB = (Number of users created \* Number of SalesOrgs \* 1 Kilobyte) divided by 1024
7. Save your changes.