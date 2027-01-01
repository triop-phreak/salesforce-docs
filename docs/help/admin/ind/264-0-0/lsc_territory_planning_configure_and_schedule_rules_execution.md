---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c41cc83f33b28d349d854915698a42c0283c37993b1fea9f920d94f53b6ef01f
title: Configure and Schedule Territory Planning Rules Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_territory_planning_configure_and_schedule_rules_execution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_territory_planning_configure_and_schedule_rules_execution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 877e893be26f8184810b88ecf1ffdfd28be0160497d412e82cb8cd92c5143c3e
description: Set up the scheduled flow that refreshes planning data and creates territory associations.
products:
  - Life Sciences
release: "264"
---
# Configure and Schedule Territory Planning Rules Execution

Set up the scheduled flow that refreshes planning data and creates territory associations.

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
      </table>

## Assign the Default Workflow User

1. From Setup, in the Quick Find box enter Process Automation Settings, select **Process Automation Settings**.
2. For Default Workflow User, enter Admin User.
3. Save your changes.

## Create the Scheduled Flow from the Template

1. From Setup, in the Quick Find box enter Flows, and then select **Flows**.
2. Open the managed-installed Refresh and Execute Territory Planning Rules scheduled autolaunched flow template.
3. Click **Save As New Flow**.
4. If you changed the API name of DPE definition when you created it from the DPE template, update the first action element in the flow.
    1. Delete the Create LSC Commercial Territory Planning CRMA Dataset action element.
    2. Add an action element and select it.
    3. In the Properties pane, find and select the action with the DPE name you created.
    4. Select **Manually assign variables (advanced)**.
    5. For the accepted and Batch Job Id output variables, select the corresponding resources used by the flow.

## Verify the Batch Job

1. From Setup, in the Quick Find box enter Batch Management,and then select **Batch Management**.
2. Open the Process Accounts for Territory Planning batch job by clicking the batch job label.
3. Verify that the batch job is active, uses the Account object, and is of the AccountTerritoryPlanning type. Ensure that batch sizes and filters are correctly configured. The standard definition has no filters and processes all accounts in segments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

To process a filtered set of accounts, create and activate a batch definition that uses the Account object and the AccountTerritoryPlanning type instance. Configure its batch job name, batch definition name, process type, executor process, batch size, start time, entry criteria, and retry strategy. In the flow, replace the existing batch action with an action that uses the new batch API name.

## (Optional) Customize the Scheduled Flow

If you're using a batch definition to process a filtered set of accounts, update the scheduled flow to use the batch job you created.

1. Open the Execute Territory Planning Rules action element in the flow.
2. Set Sales Plan Id to the ID of the plan that you created. Get the ID from a Segment Builder URL or run this query in Developer Console.
    
    `SELECT Id, Name`
    
    `FROM sfsp__SalesPlan__c`
    
    `WHERE Name = '<sales plan name>'`
3. Set Territory Model Id to the ID that you recorded from the active Sales Plan model. To verify the ID, run this query in Developer Console and select the intended active model.
    
    `SELECT Id, Name`
    
    `FROM Territory2Model`
    
    WHERE Name = '<territory model name>'
4. Process selected alignments.
    1. Edit the existing Text resource for alignment IDs. If the flow doesn't contain this resource, create it.
    2. Enter the IDs as comma-separated values.
    3. Map the resource to TPAlignmentIds.
5. Process selected segments.
    1. Edit the existing Text resource for segment IDs. If the flow doesn't contain this resource, create it.
    2. Enter the IDs as comma-separated values.
    3. Map the resource to SegmentIds.
    4. Retrieve IDs with this query and select only records that represent the intended segments.
        
        `SELECT Id, Name`
        
        `FROM sfsp__SalesNode__c`
6. Set the Should Replace Existing Territory Associations flag.
    - To delete existing manual object-to-territory and user-to-territory associations and rebuild associations from Territory Planning, set the value to True.
    - To preserve manual associations and insert or update associations generated from Territory Planning, set the value to False.

## Configure the Flow Schedule and Activate the Flow

1. On the Start element of the flow, click **Edit**.
2. Select a start date, start time, and frequency for the scheduled flow.
3. Save your changes.
4. Activate the flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If the frequency is **once** and the start date and time are in the past, the flow doesn't run. For other frequencies, the flow runs at the next scheduled time.