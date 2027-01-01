---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ad0fae04bd07c716bec767a85eeaccbe61d252f39bf8c37a4abc789ba44779d
title: Use Portability Policies to Execute a Data Subject Access Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_execute_ds_access_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_execute_ds_access_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bc12396148e40f97de2cb5177ebe9124cc99613a9e97d0092ec65c1fffcc8bf
description: Execute data subject access requests from Privacy Center. Run portability policies to identify and compile relevant customer data.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Use Portability Policies to Execute a Data Subject Access Request

Execute data subject access requests from Privacy Center. Run portability policies to identify and compile relevant customer data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23789e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23789e68 ">To use the Data Subject Access Requests feature:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23789e68 ">ModifyAllData, ManageDsarPolicy, and ExecuteDsarPolicy</td>

          </tr>
        </tbody>
      </table>

To run a portability policy:

1. From the Privacy Center dashboard, under Portability Policies, click **Go to the DSAR Policy Manager in Setup**.
2. Choose an activated policy that includes the root object that matches the record ID included in the data subject access request.
3. Next to the policy name, from the dropdown list, click **Run**. If the option to run a policy isn’t listed, click **Activate**, and then run the policy.
4. Enter the record ID included in the data subject access request, and then click **Run**. You receive a confirmation when the policy finishes successfully.