---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bdd2c341cdc07aa905fb338f3bedb25cc8ba932c876835ffdb57dd6090040f7
title: Get Your Org Ready for Video Visit Self-Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_virtual_care_get_your_org_ready_for_video_visit_self_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_virtual_care_get_your_org_ready_for_video_visit_self_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 536c0069d2679fe0e2f445430c78ddf08f21341b0e1b139b19208718df1a72fd
description: Video Visits Self-Service uses Omnistudio, Provider Search, Intelligent Appointment Management, Salesforce Scheduler, and Video Visits. Verify that all of these features are enabled and configured.
products:
  - Health
release: "264"
---
# Get Your Org Ready for Video Visit Self-Service

Video Visits Self-Service uses Omnistudio, Provider Search, Intelligent Appointment Management, Salesforce Scheduler, and Video Visits. Verify that all of these features are enabled and configured.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the
                Customer Community or Customer Community Plus user license</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d195215e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195215e66 "> To administer Provider Search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195215e66 ">Health Cloud Provider Network Management permission set and Data Pipelines Base User
              permission set </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195215e66 "> To administer Video Calls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195215e66 ">Health Cloud Video Calls permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195215e66 "> To edit OmniScripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195215e66 ">OmniStudio Admin permission set </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195215e66 "> To schedule appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195215e66 ">Health Cloud Appointment Management permission set </td>

          </tr>
        </tbody>
      </table>

1. Verify Omnistudio settings are configured.
    1. From Setup, in the Quick Find box, enter Omnistudio, and then select **OmniStudio Settings**.
    2. Verify **Managed Package RunTime** is disabled. If it isn't, disable it.
2. Verify Provider Search is enabled.
    1. From Setup, in the Quick Find box, enter Provider Search, and then select **Provider Search Settings**.
    2. If not already done, enable Provider Search and complete all required setup steps.
3. Verify Patient Appointment Management Scheduling s enabled.
    1. From Setup, in the Quick Find box, enter Intelligent Appointment, and then select **Intelligent Appointment Management Settings**.
    2. If not already done, enable Patient Appointment Scheduling and complete all setup steps.
4. Enable Salesforce Scheduler.
    1. From Setup, in the Quick Find box, enter Salesforce Scheduler, and then select **Salesforce Scheduler Settings**.
    2. **Enable** Salesforce Scheduler for Health Cloud. Follow the steps to configure Intelligent Appointment Management using Salesforce Scheduler.
5. Verify Video Calls is enabled.
    1. In Setup, in the Quick Find box, enter Video Call, and then select **Video Call Settings**.
    2. If not already done, enable Video Calls and accept the agreement.

#### See Also

- [_Salesforce Help_: OmniStudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Provider Search in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_setup.htm&release=264.0.0&type=5 "To set up Provider Search, first ensure your data is ready. Then you can give users access to the right fields and enable the necessary features in Setup. After that you can configure your users’ search experience.")
- [_Salesforce Help_: Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.set_up_intelligent_appointment_management.htm&release=264.0.0&type=5 "Scheduling and managing appointments is at the center of key patient engagement processes such as patient intake, cost estimation of services, patient education, and post-visit surveys. With the Health Cloud Intelligent Appointment Management's easy-to-use console, call center agents and care coordinators can efficiently and accurately schedule appointments.")
- [_Salesforce Help_: Setup Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=ind.appointment_scheduling_system_salesforce_scheduler.htm&release=264.0.0&type=5 "You can book and manage patient appointments by using Salesforce Scheduler with Intelligent Appointment Management. Set up the data required to schedule providers and assets, such as service territories and resources, shifts and operating hours, and engagement channels.")
- [_Salesforce Help_: Enable Video Calls](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_enable_video_calls.htm&release=264.0.0&type=5 "Enable Video Calls so that you can set up video appointments.")