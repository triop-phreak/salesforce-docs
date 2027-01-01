---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb08c6cc88e0e50bf7ad8761c9546fb14a8297b2f9f3cefc52005f8514013a3a
title: Set Up Service Objectives for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_service_objective.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_service_objective.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11c9aaeb1101d9067d3879bc4d3f7dd661461897c0b94aa836c54daa30515377
description: Service objectives indicate your scheduling goals and help in efficient resource assignment. First, verify that all required user profiles use the Skill Preference record type and page layout as the default for the Service Objective object. Then, create service objectives for each skill type that you have set up for your home health agency.
products:
  - Health
release: "264"
---
# Set Up Service Objectives for Home Health

Service objectives indicate your scheduling goals and help in efficient resource assignment. First, verify that all required user profiles use the Skill Preference record type and page layout as the default for the Service Objective object. Then, create service objectives for each skill type that you have set up for your home health agency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59910e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59910e63 ">To create service objectives:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59910e63 ">Field Service Admin Permission Set</td>

          </tr>
        </tbody>
      </table>

1. In Setup, select Profiles, and open a relevant profile.
2. In the Custom Object Layouts section, find and edit the Service Objectives object.
3. Click **Edit Assignment**, select **Skill Preference** as the page layout to use for the relevant profiles, and then save your changes.
4. In the Custom Record Type Settings for the profile, find the Service Objectives object and click **View Assignment**.
5. Move the Skill Preferences record type from Available Record Types to Selected Record Type.
6. Verify the Default dropdown has Skill Preferences selected, and then save your changes.
7. From the App Launcher, open the Field Service Admin app, and then select **Service Objectives**.
8. Click **New**.
9. Enter the service goal name.
10. Enter the API name for the skill type you want to add the objective for.
11. Save your changes.
12. Repeat these steps to specify the objectives for all skill types in your org.

The service objectives are ready for use. Next, add these objectives to the Home Health default scheduling policy.

#### See Also

- [_Salesforce Help_: Home Health Default Scheduling Policy](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_default_scheduling_policy.htm&type=5&language=en_US)
- [_Field Service_: Create and Manage Field Service Scheduling Policies](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling.htm&type=5&language=en_US)
- [_Field Service_: Create and Manage Field Service Work Rules](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules.htm&type=5&language=en_US)
- [_Field Service_: Create and Manage Field Service Objectives](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives.htm&type=5&language=en_US)