---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc220ebd47a8254e4bb7d9faac8699b9a1daefc90fcde4e7051150a53410437b
title: Enable Intelligent Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/meet_the_appointment_management_setup_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.meet_the_appointment_management_setup_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e65cb79b9a51a27467ad3d6d376e41f0c29c74b0e20536f50bfedea6c3e8b1fb
description: Turn on Intelligent Appointment Management settings to get started with Intelligent Appointment Management. Follow guided setup steps that walk you through basic data setup and additional tasks such as connecting to Salesforce Scheduler or an external scheduling system. You can also optionally set up features such as patient self-scheduling and advanced mutli-step scheduling.
products:
  - Health
release: "264"
---
# Enable Intelligent Appointment Management

Turn on Intelligent Appointment Management settings to get started with Intelligent Appointment Management. Follow guided setup steps that walk you through basic data setup and additional tasks such as connecting to Salesforce Scheduler or an external scheduling system. You can also optionally set up features such as patient self-scheduling and advanced mutli-step scheduling.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d208597e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208597e66 ">To use Health Cloud</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208597e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Intelligent Appointment Management Settings, and then select **Intelligent Appointment Management Settings**.
2. Turn on **Intelligent Appointment Management**. The page shows the guided setup steps.
3. Follow the guided steps to confirm prerequisite setup such as Provider Search and create the necessary records for appointment scheduling. Then click **Salesforce Scheduler** to complete the steps to connect to Salesforce Scheduler or click **External Scheduling** to connect to an external scheduling system.
4. Follow additional guided setup steps to configure optional features.
    1. Click **Optional Setup** and follow steps to configure optional features such as provider badges, an appointment guidance flow. and CRM Analytics Prediction to reduce patient no-shows.
    2. Click **Self-Scheduling** and follow steps to build an Experience Cloud site where patients can book their own appointments.
    3. Click **Advanced Scheduling** and follow steps to configure features that address more complex scheduling needs.

#### See Also

- [Set Up Provider Search in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_setup.htm&release=264.0.0&type=5 "To set up Provider Search, first ensure your data is ready. Then you can give users access to the right fields and enable the necessary features in Setup. After that you can configure your users’ search experience.")