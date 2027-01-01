---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99f26dfe311aae460f6581da54a97f442c21bb682e9bcc247137389b651908fe
title: Add Service Objectives to Home Health Scheduling Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_service_objective_scheduling_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_service_objective_scheduling_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee116fbf09911d85f60590d77958801470d4dfd775c01e5f42c281bdda1640af
description: After you create service objectives for each skill type, add the objectives to Home Health’s default scheduling policy and specify the weight. This configuration helps Home Health to consider the weight defined for each skill and assign the most suitable care resource to patients.
products:
  - Health
release: "264"
---
# Add Service Objectives to Home Health Scheduling Policy

After you create service objectives for each skill type, add the objectives to Home Health’s default scheduling policy and specify the weight. This configuration helps Home Health to consider the weight defined for each skill and assign the most suitable care resource to patients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105943e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105943e63 ">To manage scheduling policy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105943e63 ">Field Service Admin Permission Set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, open the Field Service Admin app, and then select **Scheduling Policies**.
2. Select **Home Health Default Scheduling Policy**.
3. Go to the **Related** tab.
4. Click **New** under Scheduling Policy Objectives.
5. Select a service objective that you want to add to the scheduling policy.
6. Specify the weight for the objective. A higher value indicates a higher weight for the skill type.
7. Save your changes.
8. Repeat these steps to add all the service objectives that you configured for the skill types in your org.

The Home Health default scheduling policy uses the weight information of the service objectives to rank skill preferences. Home Health then assigns a care resource to a home visit per the patient’s skill preference.

#### See Also

- [_Salesforce Help_: Home Health Default Scheduling Policy](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_default_scheduling_policy.htm&type=5&language=en_US)
- [_Field Service_: Create and Manage Field Service Scheduling Policies](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling.htm&type=5&language=en_US)
- [_Field Service_: Create and Manage Field Service Work Rules](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules.htm&type=5&language=en_US)
- [_Field Service_: Create and Manage Field Service Objectives](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives.htm&type=5&language=en_US)