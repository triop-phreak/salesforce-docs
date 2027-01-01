---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1354fe673b4f8ab47b011314ea9246e284e8e4454565806f6f4566409cfeb60d
title: Track Route Optimization Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_finetune_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6db4f479dd886e175bc4a8a4ee71873d8e3252a8d916bb48908061d886334135
description: As a manager, monitor the progress of your reps’ route optimization by using the Maps Advanced Route Template User object. Verify the last time that your reps' routes were optimized in Salesforce Maps Advanced, and identify errors.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Track Route Optimization Status

As a manager, monitor the progress of your reps’ route optimization by using the Maps Advanced Route Template User object. Verify the last time that your reps' routes were optimized in Salesforce Maps Advanced, and identify errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9760e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9760e60 ">To customize settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9760e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

You can create reports and list views from the Maps Advanced Route Template User object. Use these high-level steps to create a central view of all users' route optimizations still in progress.

1. In Setup, create a custom object tab based on the Maps Advanced Route Template User object.
2. From the App Launcher, find and select your new Maps Advanced Route Template User tab.
3. On the tab, name and enter a new list view to show the route optimization progress. For example, Routes in Progress.
    1. Select the fields that you want to show and the sort order. For example, you can show the Maps Advanced Route Template User Name, User, Current Processing Status Bulk, Job Submitted At, and other fields.
    2. Filter the list view as follows: Current Processing Status Bulk not equal to Available for Submission.
    3. Save your work.

To troubleshoot errors, use the debug logs. From the App Launcher, find and select **Maps Debug Logs**. For example, this debug log shows an optimization error that the rep saw in his calendar view.

![Maps debug log for an optimization error that occurred for Alan Smith's routes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/maps_adv_error_user.png)

You can create reports and list views based on the Maps Debug Log object.

#### See Also

- [_Salesforce Help_: Create Lightning Page Tabs](https://help.salesforce.com/s/articleView?id=platform.creating_flexipage_tabs.htm&type=5&language=en_US)