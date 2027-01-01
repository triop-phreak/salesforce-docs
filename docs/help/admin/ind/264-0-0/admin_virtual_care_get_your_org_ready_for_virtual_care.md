---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f785eb7c9b2c228add94976bf3491c4df8d227e75ce9a0c52ab8d5519603ce3f
title: Get Your Org Ready for Virtual Care
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_virtual_care_get_your_org_ready_for_virtual_care.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_get_your_org_ready_for_virtual_care.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bef10d42a9087ac3207ee84af53d16ecb912126b757640764aee10669e8dfa0d
description: Before you set up Virtual Care, enable and configure the required supporting features.
products:
  - Health
release: "264"
---
# Get Your Org Ready for Virtual Care

Before you set up Virtual Care, enable and configure the required supporting features.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178312e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178312e66 ">To use Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178312e66 ">Health Cloud Foundation permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178312e66 ">To administer Video Calls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178312e66 ">Health Cloud Video Calls permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178312e66 ">To administer Provider Search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178312e66 ">Data Pipelines Base User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178312e66 ">To administer Intelligent Appointment Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178312e66 ">Health Cloud Appointment Management permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178312e66 ">To administer Omnistudio:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178312e66 ">OmniStudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Assign the Health Cloud Foundation, Health Cloud Appointment Management, and Health Cloud Video Calls permission sets to the users or groups that represent your call center agents and care coordinators.
2. Enable and configure Provider Search.
3. Enable and configure Intelligent Appointment Management.
4. Set up and configure Salesforce Scheduler.

#### See Also

- [_Salesforce Help_: Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Omnistudio for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_omnistudio.htm&release=264.0.0&type=5 "Use Omnistudio to create guided interactions and other rich user experiences without code. You can even create applications and workflows using data from Health Cloud and from external sources.")
- [Set Up Provider Search in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_setup.htm&release=264.0.0&type=5 "To set up Provider Search, first ensure your data is ready. Then you can give users access to the right fields and enable the necessary features in Setup. After that you can configure your users’ search experience.")
- [Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.set_up_intelligent_appointment_management.htm&release=264.0.0&type=5 "Scheduling and managing appointments is at the center of key patient engagement processes such as patient intake, cost estimation of services, patient education, and post-visit surveys. With the Health Cloud Intelligent Appointment Management's easy-to-use console, call center agents and care coordinators can efficiently and accurately schedule appointments.")
- [Set Up Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=ind.appointment_scheduling_system_salesforce_scheduler.htm&release=264.0.0&type=5 "You can book and manage patient appointments by using Salesforce Scheduler with Intelligent Appointment Management. Set up the data required to schedule providers and assets, such as service territories and resources, shifts and operating hours, and engagement channels.")