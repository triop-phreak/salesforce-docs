---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8d7727a6ca8fec7d5e52f1e7902288dcc1e461d1222dd1b3ae217b8b793e39d
title: Edit the Organization-Wide Sharing Defaults for Financial Assistance Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_orgwide_sharing_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_orgwide_sharing_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 284a327368ac569af8e21166080a101b34c68c9d97cda31b922626d3019e8f71
description: Edit the organization-wide default sharing default settings on certain objects to provide access to a set of users.
products:
  - Life Sciences
release: "264"
---
# Edit the Organization-Wide Sharing Defaults for Financial Assistance Program

Edit the organization-wide default sharing default settings on certain objects to provide access to a set of users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93770e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93770e66 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93770e66 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

To use Financial Assistance Program, update the internal access settings of these objects to Public Read Only:

- Benefit Assignment
- Flow Orchestration Instance Related Obj
- Orchestration Run
- Orchestration Stage Run
- Orchestration Step Run
- Process Exception
- Program Enrollment

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select it.
2. Under Organization-Wide Defaults, click **Edit**, and then update the default internal access of the objects to Public Read Only.
3. Save your changes.