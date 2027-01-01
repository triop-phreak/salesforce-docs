---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9341501dee18a61ce57daf4eef70a4e534cde8f9536102a7e8fc0983d79d80c3
title: Create the CRM Analytics Dataset for Territory Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_territory_planning_create_crm_dataset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_territory_planning_create_crm_dataset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebfa71e2db72359398704089d72b2f9b73a439b52be7621d7e95f4947ffb29dd
description: Create a dataset by cloning the Create CRMA Dataset for Life Sciences Cloud Territory Planning Data Processing Engine (DPE) template.
products:
  - Life Sciences
release: "264"
---
# Create the CRM Analytics Dataset for Territory Planning

Create a dataset by cloning the Create CRMA Dataset for Life Sciences Cloud Territory Planning Data Processing Engine (DPE) template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences
                Cloud, the Life Sciences Customer Engagement managed package, and these add-on licenses.</p>
              <ul>
                <li>Life Sciences Cloud for Customer Engagement</li>

                <li>AnalyticsQueryServiceForSalesPlanning</li>

                <li>SalesPlanning</li>

                <li>SonicEmbeddedStoreBase</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d139557e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139557e82 ">To create a DPE definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139557e82 "><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm&amp;language=en_US" target="_blank">View permissions</a></td>

          </tr>
        </tbody>
      </table>

## Create a DPE Definition from the DPE Template

1. From Setup, in the Quick Find box, enter `Data Processing Engine`, and then select **Data Processing Engine**.
2. Find and select **Create CRMA Dataset for Agentforce Life Sciences Territory Planning**.
3. Click **Save As** to save the template as a new DPE definition.
4. Modify the name, API name, and description for the DPE definition.
5. Review the DPE nodes in the definition and customize them as needed.
6. Activate the DPE definition.
7. Run the DPE definition.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If you receive an error that a field isn’t visible or accessible, grant the integration user field-level access to the field, and run the DPE again.

For more information on DPE Definitions, see [Work with Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_work_with_dpe.htm&type=5&language=en_US).

## Verify the DPE Definition Status

1. From Setup, in the Quick Find box, enter Monitor Workflow Services, and then select **Monitor Workflow Services**.
2. Find the DPE definition you created and confirm that its status is Completed.

## Validate CRM Analytics DPE Dataset

1. From the App Launcher, find and select **Data Manager**.
2. Select **Data Assets**, and confirm that the generated dataset name matches the name configured in the final writeback dataset node in the DPE.
3. Open the dataset and then click **Explore**.
4. Confirm that account IDs are populated, each account has one row, and the fields required for territory planning contain expected values.