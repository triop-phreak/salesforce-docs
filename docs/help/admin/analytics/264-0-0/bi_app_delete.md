---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72d2eb13ac5cd80a8df5d17d96839b4fcd07bacc964e2df9e297ae2f461b204c
title: Delete an App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 374e5e11d28fb1c092bac8a24d514e1198f3264f72ee45598f07e96b020063ba
description: If you have Manager access to an app, you can delete it. Deleting an app permanently removes all of its lenses, dashboards, and datasets from CRM Analytics.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Delete an App

If you have Manager access to an app, you can delete it. Deleting an app permanently removes all of its lenses, dashboards, and datasets from CRM Analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173530e72">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173530e72 ">To delete an app:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173530e72 ">Use CRM Analytics and Manager access to the app</td>

            </tr>
          </tbody>
        </table>

1. Open the app, and then click **Delete**.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_warning.png)
    
    Warning You can’t recover a deleted app.
    
    If applicable, CRM Analytics lists the lenses and dashboards outside of your app that will be affected. When the datasets belonging to your app are deleted, any lens or dashboard that references those datasets becomes unusable.
    
    ![Delete app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_delete_app.png)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)
    
    Important Only lenses and dashboards to which you have access appear in the list. If you don’t have access to them, lenses and dashboards aren’t listed even though they have references to datasets in your app.
2. Click **Delete Asset(s)**.