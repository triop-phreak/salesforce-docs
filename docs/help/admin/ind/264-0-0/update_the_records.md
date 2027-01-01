---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ead76d4ae2a5dde283dd71c359179219bbb9f72d64d609f890b45f014bb6d116
title: Update Appointment Prediction Model Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/update_the_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.update_the_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57cea6aa69b2ff893c4b37bfe37faaa3b20ddce85b5af6fb03fdab2a8ca50c9f
description: The CRM Analytics Prediction add-on uses Health Cloud records to create an appointment prediction model. The data model can use records up to 730 days old. To keep the model up to date, run a dataflow to refresh the model with new records.
products:
  - Health
release: "264"
---
# Update Appointment Prediction Model Records

The CRM Analytics Prediction add-on uses Health Cloud records to create an appointment prediction model. The data model can use records up to 730 days old. To keep the model up to date, run a dataflow to refresh the model with new records.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136228e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136228e66 ">To use Einstein Discovery</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136228e66 ">CRM Analytics for Healthcare</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Analytics Studio**.
2. In the navigation tree, click **Data Manager**, then click **Manage Dataflows**.
3. Click the **DATAFLOWS** tab.
4. Identify the dataflow for your prediction model.
    
    For example, Likelihood to Attend v4 Maximize Patients Appointment Show ED. Or something named more generic.
    
    ![image showing the run now and schedule options for a data flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/data_flows.png)
5. Click the dropdown menu for the dataflow and select one of these options.
    - Run Now: To source new records from Health Cloud right away.
    - Schedule: To run the dataflow later. To use time-based synchronization, specify your preferences using the **Schedule by** and **Start at** options. Otherwise, select **Event-based** and choose your event criteria, such as Salesforce local connection syncs.
6. Save your changes.