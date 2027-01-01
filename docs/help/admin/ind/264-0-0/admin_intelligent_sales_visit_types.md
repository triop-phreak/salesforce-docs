---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb1211c2de94c32f1ea652aa1ead8ac03f0fccffd60dc8d179805230a59cdf1e
title: Set Up Action Plan Templates for Surgical Case Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_intelligent_sales_visit_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_visit_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 460c4ee7650ddb314e5ad00b19bd915739609da6f200e42b46472391bc431c14
description: Action plan templates define the sets of tasks your sales reps perform during visits. Our system automatically creates Assessment Task records for scheduled surgical case visits using the details you define in these action plan templates. Action plan templates created for surgical case visits use flows as visit tasks for your sales reps.
products:
  - Life Sciences
release: "264"
---
# Set Up Action Plan Templates for Surgical Case Visits

Action plan templates define the sets of tasks your sales reps perform during visits. Our system automatically creates Assessment Task records for scheduled surgical case visits using the details you define in these action plan templates. Action plan templates created for surgical case visits use flows as visit tasks for your sales reps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d137824e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137824e66 ">To add an action plan template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137824e66 ">Create on action plan</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137824e66 ">To create flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137824e66 ">Manage Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137824e66 ">To use flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137824e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

Before you create an action plan template for a surgical case visit, make sure you have the business flows that your sales reps need for their assessment tasks. You can either build your own flows using the Flow Builder, or you can use the Patient Registration and Order Authorization flows provided with Intelligent Sales. If you create a flow, make sure that this flow accepts `VisitId` and `AssessmentTaskId` as input.

1. Create an action plan template.
    1. From the App Launcher, find and select **Action Plan Templates**.
    2. Click **New**.
    3. Enter a name and description.
    4. Make sure that **Let users add items to action plans** isn’t selected.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note We recommend not selecting **Let users add items to action plans** to prevent sales reps from adding unauthorized tasks to their action plans.
    5. In the Action Plan Type field, select **Assessment Execution**.
    6. In the Target Object field, select **Visit**.
    7. Save your work.
2. Add task flows in an action plan template and publish it.
    1. In the Items tab of your action plan template, click **Add Flow**.
        
        ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)
        
        Warning Only add task flows to your template. Intelligent Sales doesn’t support assessment task definitions.
    2. In the Task Flow picklist, select a flow to add to your template.
    3. If you want this task to be mandatory during visits, select **Required**.
    4. Save your changes.
    5. Add more task flows as needed.
    6. After you add all task flows for your template, click **Publish Template**.