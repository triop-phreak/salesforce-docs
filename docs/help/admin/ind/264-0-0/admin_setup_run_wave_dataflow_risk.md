---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 154cb0cc5c96eb7bab26a9be9b4649258be1e73ef1cf5c87db0b9e0e206d86f8
title: Set Up and Start Risk Scoring Dataflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_setup_run_wave_dataflow_risk.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_setup_run_wave_dataflow_risk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2c61c7a41d4e1583ab4cfdb81d33cbf5beca1821f0ed3dc8ba7a1f719654fea
description: Set up row-level security to restrict access to records as needed. Schedule the app to refresh daily to ensure that it’s using up-to-date data.
products:
  - Health
release: "264"
---
# Set Up and Start Risk Scoring Dataflow

Set up row-level security to restrict access to records as needed. Schedule the app to refresh daily to ensure that it’s using up-to-date data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

If a CRM Analytics user has access to a dataset, they have access to all records in the dataset, by default. Only grant access to people who have a valid need to know the PHI of all patients your organization treats. However, you can implement row-level security on a dataset to restrict access to records. To implement row-level security in this dashboard, update the default dataflow to add a row-level security filter to the datasets associated with Account and Contact. These filters can be used to restrict access so that users see only the information that they can access based on their role. [Row-Level Security for Datasets](https://help.salesforce.com/articleView?id=bi_security_datasets_row_level.htm&language=en_US) provides more information on implementing row-level security for datasets.

To schedule your app, see [Schedule Data Refresh for a CRM Analytics App](https://help.salesforce.com/s/articleView?id=analytics.bi_templates_schedule_dataflow.htm&type=5&language=en_US). Select a time outside normal work hours so the data refresh doesn’t interrupt business activities.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The app refresh could take time to finish depending on the size of the datasets. Data must be present in the org for dataflow to work. For the initial dataflow, the org must contain at least one Provider record with a valid Related Contact record.