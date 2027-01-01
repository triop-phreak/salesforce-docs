---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14df5ea7c5ebdfdc3dd5398600b22e6903c2a046a0959e1cb3023c3981585822
title: Configure Automatic Repair for a Bridget Task
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_bridget_automatic_repair.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_automatic_repair.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fef5c1e84a2ce4dd7cdb2499e201c8927f78b07e8ca3bcbfd1cedb95e8eaf8a
description: Choose what Bridget can do when a browser step fails. Automatic repair is the saved default for a task's integration.
products:
  - Cross Cloud
release: "264"
---
# Configure Automatic Repair for a Bridget Task

Choose what Bridget can do when a browser step fails. Automatic repair is the saved default for a task's integration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d15019e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d15019e39 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d15019e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15019e73 ">To manage integrations in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15019e73 ">Admin role or Integration Admin role</td>

          </tr>
        </tbody>
      </table>

Open the task's integration in Bridget. You need permission to manage that integration. Create and test the Bridget task before you change its repair level. See [Create and Test a Bridget Task](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_create_test_task.htm&release=264.0.0&type=5 "Create a Bridget task by recording work you already know how to do, reviewing what Bridget learned, and testing it before you use it in a live workflow.").

When a browser step fails, the automatic repair level controls how much Bridget can do to recover that step with its original inputs. Bridget looks for a way to complete the failed step using the same inputs. The run continues when the retry succeeds and passes the existing checks. A selector is how Bridget identifies a page control. The separate Automatic retries setting can restart the whole run after certain temporary errors.

Full is the default for new integrations.

1. Open the task's integration in Bridget.
2. Open **Integration actions** | **Settings**, and then expand **Automatic repair**.
3. Choose a level.
    - **Off**. Skip automatic repair. Use this level when an unexpected page state needs human review.
    - **Limited**. Let Bridget retry an existing step and repair eligible selector checks within their existing rules. Use this level for transient failures when you want tighter limits on what Bridget can change.
    - **Full**. Let Bridget look for a changed button or field and handle a blocking informational pop-up. Full is the default for new integrations.
4. Select **Save settings**, and then select **Refresh integration**.
5. Reopen **Settings** and confirm your choice.

![What a Repair Can Change](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_example.png)

What a Repair Can Change

In one sandbox run, the Submit request button's selector changed. With Full, Bridget found the same button, retried the click, and confirmed that the request went through.

In a second sandbox run, the site added a required confirmation. Bridget stopped with the dialog open, and the request stayed unsubmitted. Update and test the integration when the business steps change.

To try a different level for one test, open **Run a test** and use **Healing level**. **API default** uses the saved integration setting. Choosing a different level applies to that test only. **Developer** is a separate sandbox option for authorized testing.

To review what happened, open the run and view **Run activity** | **Recovery history**. Review the failed step, any repair attempts, and the retry outcome. Open the screenshot when one is available. Bridget can save successful repairs in place on the existing integration version for later runs.