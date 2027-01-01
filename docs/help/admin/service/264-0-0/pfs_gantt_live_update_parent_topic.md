---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f651b8247209ddfab44f0ae281b240c46bbc82ba76207b73f01ab0ee50a07bd0
title: Turn On Field Service Gantt Live Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_gantt_live_update_parent_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_gantt_live_update_parent_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af2e5cc4fb71dec998d37ed24f365006a8170efcfd217f5905002ecf72710f66
description: Choose how to trigger Gantt live updates so that dispatchers don’t have to rely on timed updates. To get enhanced live update capabilities, choose to work with Enhanced Live Updates.
products:
  - Field Service
release: "264"
---
# Turn On Field Service Gantt Live Updates

Choose how to trigger Gantt live updates so that dispatchers don’t have to rely on timed updates. To get enhanced live update capabilities, choose to work with Enhanced Live Updates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

## Get Improved Real-Time Updates with Enhanced Live Updates

Choose to have the Gantt auto-refresh with Enhanced Live Updates to experience better performance and get significantly faster near real-time updates. This feature’s enhanced capabilities let you handle large datasets efficiently, experience a stable environment, and effectively manage time-sensitive and critical tasks. By choosing to work with Enhanced Live Updates, you can respond faster to urgent changes with increased confidence that scheduling decisions are based on accurate, up-to-date information. Enhanced Live Updates is available to Experience Cloud site users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30984e110">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30984e110 ">To configure the Field Service managed package:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30984e110 ">Customize Application</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30984e110 ">To enable Enhanced Live Updates:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30984e110 ">Field Service Admin permission set</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select the **Field Service Admin** app, and then click the **Field Service Settings** tab.
2. Click **Dispatcher Console UI** | **Updating the Gantt**.
3. Under Enhanced Live Updates, click **Enable**. When you enable Enhanced Live Updates, these prerequisites are checked and automatically adjusted.
    - Field Service Integration setting is enabled
    - Remote site is activated
    - Field Service Integration permission set is up-to-date
4. If Enhanced Live Updates doesn’t have read access to all fields in the service appointment’s field sets, it doesn’t provide updates. Click **Update** to update the Field Service Integration permission to include read access for those fields.
5. Save your changes.

You can use timed updates instead of live updates to set the Gantt’s refresh frequency. On the same Updating the Gantt page, under Timed Updates, enter the number of seconds between Gantt refreshes. The minimum frequency is 10 seconds.

## Auto-Refresh the Gantt with Live Updates

Choose to have the Gantt auto-refresh with Live Updates. Live Updates relies on the Salesforce Streaming API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30984e247">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30984e247 ">To configure the Field Service managed package:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30984e247 ">Customize Application</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30984e247 ">To view live updates on the Gantt:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30984e247 ">Streaming API custom permission</td>

              </tr>
            </tbody>
          </table>

1. Update sharing settings so that dispatchers receive notifications only about the data they have access to.
    1. From the App Launcher, find and select the **Field Service Admin** app, and then click the **Field Service Settings** tab.
    2. Click **Dispatcher Console UI** | **Updating the Gantt**.
    3. Under Live Updates, check that each object’s sharing setting is Private. If not, update the object’s sharing setting to Private in Salesforce Setup.
2. On the same Updating the Gantt page, click **Update push topics**. Push topics are used to send event notifications on specified objects, fields, and criteria. Field Service creates push topics for these objects.
    - Service resource
    - Resource absence
    - Service appointment
    - Assigned resource
    - Service resource capacity
    - Field Service operation
    - Optimization request
3. Select **Gantt updates are enabled org wide**.
4. Select **Allow admins to use Gantt updates**.
5. Save your changes.

Gantt Live Updates has these limitations.

- Dispatchers without the Streaming API custom permission get timed updates on the Gantt, as defined in your settings.
- Live updates aren’t available to Experience Cloud site users.
- Gantt Live Update access isn’t automatically available to all admins, and too many live update requests can cause the Gantt to crash.
- Gantt Live Updates are subject to org limits for event delivery and [PushTopic Streaming Allocations](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/limits.htm).
- If the service appointments were recently updated, field values on service appointments that appear on the Gantt also get their latest value. Because formula fields don’t trigger updates to the record, formula fields never trigger the push updates to that service appointment.