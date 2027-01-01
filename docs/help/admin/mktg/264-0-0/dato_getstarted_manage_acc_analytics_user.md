---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b85ea979e736ad7b6169b563da2c8616bc8da34dcb9ce88e30bbd6b8c2c3b80
title: View Your User Activity in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_manage_acc_analytics_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_manage_acc_analytics_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c90498ffec892d9faef149ccabf97019caa491f9f994e9788aa26300ca5b10e
description: See the total active users in your account broken down by a time period, workspace and/or dashboards.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# View Your User Activity in Marketing Cloud Intelligence

See the total active users in your account broken down by a time period, workspace and/or dashboards.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d102876e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d102876e38 ">To view user activity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102876e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. To the right of the navigation bar, click the dropdown arrow, and click the **Account Settings** gear icon.
2. In the account menu, select **Account Analytics**.
3. Click the **User Activity** tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note If you don’t see the User Activity tab, in Account settings, uncheck **Hide Account Analytics User Level Data**.
    
    ![User Analytics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/getstarted/dato_getstarted_acc_analy_user.png)
    
    View the total number of unique active users \[1\] based on the time period. Compare the total number of active user views between time periods. For example, total number of active users during the past 90 days versus the 90 days before the selected period (previous period). View the Daily Active Users per day, week, or month \[2\].
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note Days without active users are considered zero days and are included in the average.
    
    View the Most active User Groups during the total number of active days. \[3\] View the Most active users \[4\]
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note Users who don’t belong to a user group are grouped under No User Group.
4. Apply filters to change the data displayed on the page. For example, if you filter by a specific workspace, only the data of the selected workspace is counted and displayed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note For Time Period, if you select Last 24 Hours, it doesn’t include the overtime chart because account analytics doesn’t support hourly analysis. The Workspaces filter is available only at the account level.