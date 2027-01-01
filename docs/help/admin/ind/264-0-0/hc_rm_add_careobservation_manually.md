---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d89292e5603787892f1336ed4d9077ab947fcbc37fa0cca3db4a6598053300b3
title: Manually Add a Care Observation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_rm_add_careobservation_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_rm_add_careobservation_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1a930825a3a386274023aa39632b7e425788e3dada9694f80cd3842a77e030a
description: Care observations typically come from external systems. As a care coordinator, you can also add care observations manually. You can then use the remote monitoring charts to analyze the data and health metrics to track patient health.
products:
  - Health
release: "264"
---
# Manually Add a Care Observation

Care observations typically come from external systems. As a care coordinator, you can also add care observations manually. You can then use the remote monitoring charts to analyze the data and health metrics to track patient health.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173132e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173132e66 ">To create a Care Observation record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173132e66 ">Public read\write access to the Account object</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Care Observations**.
2. Click **New**.
3. Enter a name for the care observation.
4. In Observed Subject, select the patient whose care is being tracked.
5. Select a date and time when the care observation was made.
6. Select a code for the care metric being observed. For example, Pounds.
7. Select a unit of measure.
8. Enter a numeric value for the metric observed.
9. In Expected Value, select a Care Metric Target.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note To include this care observation data in remote monitoring and to analyze this data to track patient health, select **Monitored remotely**. If you don’t select **Monitored remotely**, this care observation doesn’t appear in remote monitoring charts.
10. Save your changes.