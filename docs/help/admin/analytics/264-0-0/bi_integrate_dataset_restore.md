---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73a9b37c4b79a5f9c85895ebba64d5e53e3733fc052f9cae81d4baaf5346be38
title: Restore a Dataset Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_dataset_restore.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataset_restore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dbf3686f61f621a2fba0f30cda7e58c84ac47008d0e684c1395fbb78deb6000
description: Restoring a dataset rolls back its data to a previous version. Restore a dataset to reverse a recent update or to undo the results of a recipe or dataflow change.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Restore a Dataset Version

Restoring a dataset rolls back its data to a previous version. Restore a dataset to reverse a recent update or to undo the results of a recipe or dataflow change.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d169810e72">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169810e72 ">To restore a
                dataset:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169810e72 ">Manage CRM Analytics </td>

            </tr>
          </tbody>
        </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important Restoring a dataset can impact the dashboards, lenses, recipes, and dataflows that use it. Refer to the usage information on the dataset’s edit page to review the impacted assets before you restore.

1. From the Data Manager, click the **Data** tab.
2. Hover over the dataset that you want to restore, click ![Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_replication_actions_button.png), and then click **Edit Dataset**.
3. Click the Restore Dataset button (![Restore dataset button at top of dataset edit page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataset_restore_button.png)).
4. Click the version you want to restore.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note The prior two versions are stored, with any older versions deleted after 24 hours. In limited situations, a deleted version can be restored by Salesforce. Contact Salesforce Customer Support for recovery evaluation.
5. Click **Restore**.
6. Click **Restore** again to confirm.
7. To view the restore data job, click the **data monitor** link.
    
    You see the restore data job on the Monitor tab of the data manager. If CRM Analytics can’t restore the dataset, the job fails. Try restoring a later version of the dataset.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important Restoring a dataset has no effect on associated dataflows or recipes. It’s possible that when an associated dataflow or recipe next runs, it can undo the results of a restore.