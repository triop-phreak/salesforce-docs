---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c10d4c52b2eea9b7b9c9e956ea2ca46e7d2d01a1faacf4505b32496cf18394b
title: Create Geolocation Tracking Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_create_geolocation_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_geolocation_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5bc138abdf9c028e4d72c0d7a9b54542690f0f221e40e24da41b78aa5dd440f
description: Define the workflow actions that your field reps trigger to start and end geolocation tracking.
products:
  - Life Sciences
release: "264"
---
# Create Geolocation Tracking Actions

Define the workflow actions that your field reps trigger to start and end geolocation tracking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d142678e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142678e66 ">To create geolocation tracing actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142678e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select the **Life Sciences Commercial** app.
2. Click **Admin Console**, and then click the **Workflow Configuration** feature.
3. Click **Workflow Actions**.
4. Create an open component for starting geolocation tracking.
    1. Click **New**, and then select **Open Component**.
    2. Enter a name for the workflow action.
        
        For example, Start Geolocation Tracking.
    3. Enter a description.
    4. For Component Name, enter `ls_storecheck:visitWorkflowAction`.
    5. For Component Parameters, enter `{"status":"InProgress","startGeoLocation":"true"}`.
    6. Save your changes.
5. Create an open component for ending geolocation tracking.
    1. In the Workflow Actions Setup page, click **New**, and then select **Open Component**.
    2. Enter a name for the workflow action.
        
        For example, end geolocation tracking.
    3. Enter a description.
    4. For Component Name, enter `ls_storecheck:visitWorkflowAction`.
    5. For Component Parameters, enter `{"status":"Completed","startGeoLocation":"false"}`.
    6. Save your changes.