---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ac5ad597eac7860bd926f47571a76bbe237d41e1fc2ebc76d87bbf3c7ea7998
title: File an Appeal for a Financial Assistance Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_file_appeal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_file_appeal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a19bc54138f85216f68e6709e75147e3a3bde868ea3504023cee0d70db4908bd
description: File an appeal against a rejected application on behalf of a care program enrollee.
products:
  - Life Sciences
release: "264"
---
# File an Appeal for a Financial Assistance Program

File an appeal against a rejected application on behalf of a care program enrollee.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d200726e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200726e54 ">To file an appeal for a financial assistance program:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200726e54 ">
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
4. To see the rejected application, click **View Application**.
5. On the Applications tab, click **File Appeal**.
6. If needed, enter a description and upload supporting documents, and click **Done**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The flow logic and submitting process run simultaneously and can take some time.

After a patient service rep files an appeal, another rep reviews it to verify whether the identified issues were resolved. Based on the evaluation, the reviewing rep either approves or rejects the appeal.

#### See Also

- [Update the Application Appeal Limit](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_customize_appeal_limit.htm&language=en_US)
- [Customize the Appeal Timeout](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_update_appeal_timeout.htm&language=en_US)