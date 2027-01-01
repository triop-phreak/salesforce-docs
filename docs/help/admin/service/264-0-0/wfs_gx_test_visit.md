---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11faf368a1b512930c8db5d4a0159765e8df9e499a089d5fe293fb2e43a889b2
title: Test Your Guided Experience on a Visit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_test_visit.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_test_visit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88015158aba3001454efed68ca236b3f9588fcdac4820a873d3c9e779aa54538
description: Test a guided experience for Workforce Scheduling on a mobile device as the mobile worker, so that you find permission, offline, and sync problems before you roll it out.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Test Your Guided Experience on a Visit

Test a guided experience for Workforce Scheduling on a mobile device as the mobile worker, so that you find permission, offline, and sync problems before you roll it out.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13847e66">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13847e66 ">To test a guided experience on a visit:</td>
              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13847e66 ">Permission sets for Guided Experience and Workforce Scheduling mobile, assigned to the test user.</td>
            </tr>
          </tbody>
        </table>

Guided Experience flows run in the Field Service mobile app, so Flow Builder's debugger can't run a guided experience end to end. Test the full job on a mobile device.

Before you begin, set up a test visit and assign the guided experience to it. See [Assign a Guided Experience to a Test Visit](https://help.salesforce.com/s/articleView?id=service.wfs_gx_assign_test_visit.htm&release=264.0.0&type=5 "To test a new guided experience for Workforce Scheduling, set GX Flow Definition on the service appointment of a test visit. The guided experience then opens when the mobile worker taps the visit."). Test in a Workforce Scheduling sandbox on the same app version that your mobile workers use.

## Test on a Device

Log in to the latest version of the Field Service mobile app as the inspector who's the visitor for the test visit. If you're already logged in, log out and log back in.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_tip.png)

Tip Don't test as a user with the System Administrator profile, because that profile can hide missing permissions.

1. Wait for the app to finish syncing. The sync screen lists a Guided Experience item.
2. On the Schedule tab, tap the test visit. Always start from the Schedule tab. A link to a visit record opens the record, not the guided experience.
    
    Check that:
    
    - Job Home appears, with the Overview button and the job's steps.
    - The overview shows the Business Overview and Inspection Site cards.
    - The Fire Inspection step shows the label and icon that you chose.
    - The cards show the details of the visit's account and the PDF files attached to the account. Check the files on a network connection, because files aren't available offline.
    - You can't complete the step until you submit the Fire Inspection Checklist form.
    - After you complete the step, it's read-only.
    - If you scheduled a second visit with no guided experience, it opens its Details and Related tabs.

## Test Offline and Under Unusual Conditions

On a network connection, missing records can be fetched quietly, which hides gaps in your Performance Priming briefcases. To find these gaps, test offline on a physical device.

1. Turn on airplane mode on a physical device, and repeat the job on a new test visit on each platform that you deploy. If visit details are missing offline, see the Visit Details Are Missing Offline section in [Troubleshoot Guided Experience for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5 "Fix common Guided Experience problems on Workforce Scheduling visits, such as a visit that opens its Details and Related tabs instead of Job Home, or a card that is empty. Each entry names who can check and fix the problem. Admins check setup, and you can pass the mobile worker steps on to the mobile worker.").
2. Reconnect, and wait for the app to sync.
    
    To find problems that appear only under stress, also try these tests:
    
    - Leave the job and return.
    - Put the app in the background.
    - Try to skip required cards.
    - Test with a weak signal.
    - Start a checklist offline, leave it, return, and finish it.

After you change and reactivate a flow, test on a new visit. See [Assign a Guided Experience to a Test Visit](https://help.salesforce.com/s/articleView?id=service.wfs_gx_assign_test_visit.htm&release=264.0.0&type=5 "To test a new guided experience for Workforce Scheduling, set GX Flow Definition on the service appointment of a test visit. The guided experience then opens when the mobile worker taps the visit."). A job that has started keeps the version that it started with, so also test resuming a job that was half finished before the change.

To check the inspection results after the device syncs, see [Verify Data Capture Results After a Guided Experience Syncs](https://help.salesforce.com/s/articleView?id=service.wfs_gx_verify_data_capture_results.htm&release=264.0.0&type=5 "After an inspector's device syncs for a guided experience in Workforce Scheduling, check that the inspector's Data Capture responses were processed into assessment records and that the right regulatory code violations were created. Fix any responses that didn't process."). If something doesn't work, see [Troubleshoot Guided Experience for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5 "Fix common Guided Experience problems on Workforce Scheduling visits, such as a visit that opens its Details and Related tabs instead of Job Home, or a card that is empty. Each entry names who can check and fix the problem. Admins check setup, and you can pass the mobile worker steps on to the mobile worker.").

#### See Also

- [Understand Schedule Tab Details for Visits and Interactions in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_config_schedule_list_overview.htm&release=264.0.0&type=5 "Review information about the Schedule tab and compact layout before you set it up. This layout option lets your mobile workers see visit and interaction fields on the Schedule tab. Workers can scan a mixed day of field visits and on-site appointments and see who they’re meeting, where, and what kind of work before they open a record.")