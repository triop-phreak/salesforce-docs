---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67d1c92329f7bdc91932eb90409d384378ebf92e8cc67b76d1a195f332e1030b
title: Create a Record-Triggered Flow in Data Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_a_custom_platform_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_custom_platform_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1aa3966ac0cd23a2818c96c67ede4f08ff1b82b74eda95370b07221f18535807
description: Create a record-triggered flow to publish platform events of Data 360 actions. You can use the published platform event to resume your paused auto-launched flow. With a record-triggered flow, you can update another record, send a notification, initiate a process, or maintain data consistency. A record-triggered flow runs only when a record is created or updated. It can update a record 10 times faster than a record-change process.
products:
  - Data 360
release: "264"
---
# Create a Record-Triggered Flow in Data Cloud

Create a record-triggered flow to publish platform events of Data 360 actions. You can use the published platform event to resume your paused auto-launched flow. With a record-triggered flow, you can update another record, send a notification, initiate a process, or maintain data consistency. A record-triggered flow runs only when a record is created or updated. It can update a record 10 times faster than a record-change process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d152821e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152821e66 ">To create record-triggered flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152821e66 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, click ![Setup Gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_gear_icon.png), and select **Setup**.
2. In the Quick Find box, enter Flows, and select **Flows**.
3. Click **New Flow**.
4. Select **Start From Scratch**, then click **Record-Triggered Flow**, and then click **Create**.
5. From the Object dropdown, select the Data Cloud action that you want to publish custom events for.
6. Select **A record is created or updated**.
7. From the Condition Requirements dropdown, select **All Conditions Are Met (AND)**.
8. Define the condition. You can add more conditions as needed.
9. Select **Only when a record is updated to meet the condition requirements** and **Actions and Related Records**.
10. Click **Done**.
11. On the canvas, click **Add Element**, and then click **Create Records**.
12. Enter the label name and select **Use separate resources, and literal values**.
13. From the Object dropdown, select the custom platform event that you want to publish.
14. Select a field, and set values for your custom platform event.
15. Click **Done** and then click **Save**.
16. Enter the flow label, click **Save**, and then click **Activate**.
    
    The record-triggered flow is triggered every time the record is updated and the conditions are met.

When the flow is triggered, the custom platform event is published. Resume your paused autolaunched flow with the published platform event.