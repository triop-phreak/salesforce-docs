---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0adfa3d2ba1da9e9dbba25d09830628b95c5a46a77e416e452645ffdfc7100c
title: Set Up Bridget for Your Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_bridget_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e41a5bf7307e98ad61f308047df87c85c483713f30e4b4d916196a2588212dc
description: Add a Bridget integration so blueprint editors can use an approved browser-based system in Bridget tasks.
products:
  - Cross Cloud
release: "264"
---
# Set Up Bridget for Your Workspace

Add a Bridget integration so blueprint editors can use an approved browser-based system in Bridget tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d38577e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d38577e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d38577e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38577e73 ">To manage integrations in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38577e73 ">Admin role or Integration Admin role</td>

          </tr>
        </tbody>
      </table>

Before you set up Bridget, [configure the Bridget runner](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_runner.htm&release=264.0.0&type=5 "Install the Bridget runner once on a Linux virtual machine so Bridget can reach your target systems. Provision the virtual machine, create runner credentials, load the Docker image, start the runner, and confirm that it is online."). Create a dedicated service account in the target system for automated sign-in. The target system interface is available in a browser.

Set up Bridget once for each website that your workflows use. Bridget uses a service account, which is a separate sign-in account used only for this automation. Blueprint editors then select that system when they create a Bridget task.

1. Sign in to Regrello as an Admin or an Integration Admin.
2. From the left sidebar, select **Admin**, and then select **Integrations**.
3. Select **Add integration**, and then select **Bridget**.
4. Enter a name that blueprint editors can recognize, such as Supplier portal.
5. Select the system type: **Salesforce**, **SAP**, or **Generic**.
6. Enter the base URL, which is the URL a user visits to sign in to the system.
7. Enter the credentials that Bridget uses to authenticate to the system.
8. Optionally, configure two-factor authentication, certificate-based authentication, or both.
9. Save the integration.
    
    Bridget signs in to the target system. A green icon next to the integration on **Admin** > **Integrations** means the sign-in succeeded. A red icon means the sign-in failed. Bridget tests access every 6 hours and updates the icon. Blueprint editors can now select the system when they create a task.

**Next Steps:**

- [Record a Task for Bridget](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_record_task.htm&release=264.0.0&type=5 "Show Bridget how to complete one repeatable task by recording yourself completing it in a test environment.").
- [Create and Test a Bridget Task](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_create_test_task.htm&release=264.0.0&type=5 "Create a Bridget task by recording work you already know how to do, reviewing what Bridget learned, and testing it before you use it in a live workflow.").
- [Build a Content Approval Workflow in Regrello](https://help.salesforce.com/s/articleView?id=platform.afo_workflow_example.htm&release=264.0.0&type=5 "Build a content approval blueprint in Regrello to automate your team's review and sign-off process. This example walks you through creating fields, configuring stages and tasks, testing the workflow end to end, and publishing the blueprint.").