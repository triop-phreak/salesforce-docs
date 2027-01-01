---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05e4fc9c284f502eb4ff2e2f6adbf95597e3f218654b36576509283f7a4cb0fb
title: Set Up Concurrent Scheduling for Intelligent Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_concurrent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_concurrent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c85c9cbdad3224cde2f3ab22d9f93ea622d03d693eabc19a170989912745321e
description: With concurrent scheduling, schedulers can book multiple customer appointments in the same time slot. Concurrent scheduling is available with Salesforce Scheduler as the concurrency limits are set for shifts and work types. However, if you're using an external scheduler that supports concurrency, Intelligent Appointment Management reflects this as it fetches all available slots.
products:
  - Health
release: "264"
---
# Set Up Concurrent Scheduling for Intelligent Appointment Management

With concurrent scheduling, schedulers can book multiple customer appointments in the same time slot. Concurrent scheduling is available with Salesforce Scheduler as the concurrency limits are set for shifts and work types. However, if you're using an external scheduler that supports concurrency, Intelligent Appointment Management reflects this as it fetches all available slots.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d166431e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166431e69 ">To use Intelligent Appointment Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166431e69 ">Health Cloud Appointment Management</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in Salesforce Scheduler Settings, enable Concurrent Scheduling.
2. If you already have shift records in your org, execute the required Apex code.
    
    For details, see [Prerequisites to Enable Multiple Topics for Shifts Setting](https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_multiple_topics_for_shifts.htm&language=en_US).
    
    1. In the developer console, click **Debug | Open Execute Anonymous Window**.
    2. In the Salesforce Scheduler Help, copy the Apex code that migrates the work type and the shift associations. Make sure you select the code that applies when the Salesforce Scheduler for Health Cloud option is enabled.
    3. Paste the code into the window, and then click Execute.
    4. Repeat these steps to execute the code that clears the existing work type and work type data.
3. From Setup, in Salesforce Scheduler Settings, enable Multiple Topics for Shifts.
4. Set concurrency for shifts.
    1. From the App Launcher, find and select **Shifts**.
    2. Click the action menu next to a shift, and then click **Configure**. Make sure you click Configure, not Edit.
    3. Select **Maximum Appointments**. Then enter a value for the maximum number of appointments that can be booked for each topic. Topics are called work types in Health Cloud.

#### See Also

- [Enable Concurrent Scheduling](https://help.salesforce.com/s/articleView?id=platform.ls_enable_concurrent.htm&type=5&language=en_US)
- [Prerequisites to Enable Multiple Topics for Shifts Setting](https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_multiple_topics_for_shifts.htm&language=en_US)
- [Enable the Multiple Topics for Shifts Setting](https://help.salesforce.com/s/articleView?id=platform.ls_enable_multiple_topics_for_shifts_setting.htm&type=5&language=en_US)
- [Configure Shift Settings](https://help.salesforce.com/s/articleView?id=platform.ls_configure_shift_settings.htm&type=5&language=en_US)