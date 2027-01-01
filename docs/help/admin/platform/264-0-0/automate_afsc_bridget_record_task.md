---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43538ec7d99190dc632e4032bdd32bb55c5cc1540249a5ff18bfdedaf0ecbb73
title: Record a Task for Bridget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_bridget_record_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_record_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5d06b762cacf1d4fbfda7458634139d1f8c9daa344046202280dc3d2b14ced8
description: Show Bridget how to complete one repeatable task by recording yourself completing it in a test environment.
products:
  - Cross Cloud
release: "264"
---
# Record a Task for Bridget

Show Bridget how to complete one repeatable task by recording yourself completing it in a test environment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d9387e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d9387e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d9387e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9387e73 ">To manage integrations in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9387e73 ">Admin role or Integration Admin role</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9387e73 ">To edit a blueprint in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9387e73 ">Admin role, Creator role, or a user with Edit access for the blueprint</td>

          </tr>
        </tbody>
      </table>

**Before you begin, confirm:**

- The target system appears under **Validated** in Bridget **Systems**.
- You have a draft blueprint and Edit access for that blueprint.
- Prepare safe test data and the information Bridget needs to complete the task.
- Sign in to the target system with your authorized account and start from its landing page.
- Use Google Chrome or Microsoft Edge with [Bridget Recorder](https://chromewebstore.google.com/detail/bgjimmhcgkmaljpddbfnidmljmajbkgb?utm_source=item-share-cb) installed.

Recording files contain PNG and JSON files that capture browser activity. Don't enter credentials, multi-factor authentication secrets, or unapproved sensitive data while recording.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_tip.png)

Tip

To create a useful Bridget recording:

- Write down the steps. A useful recording is one that you could describe to a colleague on the phone and for which you have all required information on hand.
- Record on one site. Bridget can't navigate between systems during a recording.
- Start from the landing page. Bridget starts from the first page after logging in every time it runs, so start each task recording from that page. Bridget logs in each time it runs.
- Record one complete piece of work, such as creating one supplier record. Don't combine unrelated work in the same recording.
- Click the exact button, field, or link that Bridget should use. Bridget learns from where you click.
- Stay under 15 minutes. Keep recordings short and focused. You can split a complex task into multiple Bridget tasks and recordings.
- Bridget Recorder can store up to 13 GB of recording content. Download and remove recordings that you no longer need.

1. Open the target system in Google Chrome or Microsoft Edge.
2. Open Bridget Recorder and start recording.
3. Complete the task from start to finish.
4. Stop recording and download the recording file.
    
    Bridget uses this ZIP file, which contains PNG and JSON files, to learn the task.
5. In the Bridget task, upload the ZIP archive.
6. Review and test the generated task.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_important.png)

Important

The Bridget Recorder may capture and store Personal Data. Without limiting Customer’s obligations under the MSA, Customer shall ensure that its use of the Bridget Recorder complies with all laws and government regulations applicable to Customer, including those governing privacy, security, and employment. As between Salesforce and Customer, Customer has sole responsibility for providing notice that activity is being recorded and for obtaining any required consent to such recording.

Update the recording when task steps, expected values, or target-system behavior changes. After you upload a new recording, review and test the updated task before using it in a live process.

**Next Steps:**

- [Create and Test a Bridget Task](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_create_test_task.htm&release=264.0.0&type=5 "Create a Bridget task by recording work you already know how to do, reviewing what Bridget learned, and testing it before you use it in a live workflow.").
- [Troubleshoot Bridget](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_troubleshooting.htm&release=264.0.0&type=5 "Fix common problems when you set up, teach, or run Bridget tasks.").