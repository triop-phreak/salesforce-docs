---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 787e7051d0fe83534ff54e6546f53f78d581ec55f0c4ff2073844779d7f5f37a
title: Set Up Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_set_up_the_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_set_up_the_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d63e50a52e41636b6aeafd417e8b4094f829639ecca03b99230616aa8a4b403d
description: Your org must have the necessary licenses, and both Data 360 and Trade Promotion Management must be set up and available.
products:
  - Consumer Goods
release: "264"
---
# Set Up Your Org

Your org must have the necessary licenses, and both Data 360 and Trade Promotion Management must be set up and available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1</strong>, and <strong>Agentforce 1</strong> Editions with Consumer Goods Cloud Trade Promotion Management and Data 360</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120571e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120571e74 ">To access Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120571e74 ">Data Cloud Architect </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120571e74 ">To configure apps and assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120571e74 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. Click the **gear icon** and go to **Data Cloud Setup**.
    
    If you don't see Data Cloud Setup, your user may be missing the required permissions.
2. Make sure that you have the required permission sets.
    1. From Setup, in the Quick Find box, enter **Permission Sets**, and then select **Permission Sets**.
    2. Assign the **Data Cloud Architect** permission set to the appropriate users, such as the Salesforce admin.
    3. Assign the **Data Cloud Architect** permission set to the Accrual Ingestion Process User.
        
        If you can't find the Data Cloud Architect permission sets, your org may not have the necessary licenses. Contact your Salesforce account executive for assistance.

Complete the [Pair CG Cloud Processing Services with Your Org](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_tenant_pairing.htm&type=5&language=en_US) task.