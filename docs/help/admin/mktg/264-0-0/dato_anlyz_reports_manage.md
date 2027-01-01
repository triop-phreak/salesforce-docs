---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6eefb7dc169120bee0d62db348a4f28dcde4cf52f78179150b300dab547286eb
title: Manage Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_anlyz_reports_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_reports_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b11636b7c3ff6afe81f86c8b842ab40917f97ed85a9aae408bee64826a4224d
description: After you create a report, it appears in your reports list. From your reports list, you can view all your reports and edit, delete, and create a copy.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Manage Reports

After you create a report, it appears in your reports list. From your reports list, you can view all your reports and edit, delete, and create a copy.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d31212e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d31212e38 ">To create and manage reports </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31212e38 ">Admin or Power User</td>

          </tr>
        </tbody>
      </table>

1. On the **Analyze & Act** tab, click **Reports** in the left panel.
2. To make changes to a report, click **Edit**.
3. To create a copy of a report and make changes to it, click **Duplicate**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note You can duplicate a report with or without schedulers.
4. If a report is no longer needed, click **Delete**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note When you delete a report, it goes to your workspace bin. To restore a deleted report, contact [Support](https://help.salesforce.com/s/).
5. To view a history log of the report, click **History**. To perform actions on a specific log, select the row of the log and choose an action.
6. To run the report immediately, click **Run Now**.
7. To process the report and split the data into files by date, click **Batch Process**. Batch processing doesn’t affect the original report configuration.
8. To copy the report to another workspace to which you have permissions, click **Copy to Workspace**.
9. To remove links to the original report’s account (when pushing a report to another workspace), click **Delink**.