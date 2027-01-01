---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11bb554684b00997c186474fdb99c18022c0446c7bd146719bc506b5b3957e9d
title: Approve or Reject an Appeal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_approve_or_reject_appeal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_approve_or_reject_appeal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93164dc1b33ef9a87933376251d3e8b4015d4b26a9260b2907a3d544ad3fc4f5
description: After a patient service rep files an appeal, another patient service rep verifies whether the issues that led to the rejection of the application were resolved, and then approves or rejects the appeal.
products:
  - Life Sciences
release: "264"
---
# Approve or Reject an Appeal

After a patient service rep files an appeal, another patient service rep verifies whether the issues that led to the rejection of the application were resolved, and then approves or rejects the appeal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d241680e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241680e54 ">To update an appeal for a financial assistance program:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241680e54 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p>Rule Engine Designer permission set</p>
              <p>AND</p>
              <p>Omnistudio User permission set</p>
              <p>AND</p>
              <p>Industry Service Excellence permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Starter permission set OR Health Cloud Foundation permission set</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Care Program Enrollees**.
2. Click any care program enrollee.
3. Click the Financial Assistance Program tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The tab name for your Salesforce org can vary based on your admin setup.
4. Under Appeals History, expand the application that the appeal is filed for.
5. Verify the reasons for which the application was rejected initially.
6. Click Accept Appeal or Reject Appeal.

To review the status of the application and to view the details of each step of the application lifecycle, expand the **Verification Checklist** .

#### See Also

- [File an Appeal for a Financial Assistance Program](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_file_appeal.htm&language=en_US)