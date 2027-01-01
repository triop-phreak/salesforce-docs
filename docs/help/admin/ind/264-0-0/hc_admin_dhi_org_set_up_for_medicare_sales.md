---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1f5fb3eb18aa5b9a50f93a22fcbd6cec4e9e4481ab357cad80bc7e5bc645740
title: Get Your Org Ready to Use Medicare Sales Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_dhi_org_set_up_for_medicare_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_org_set_up_for_medicare_sales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8ad899fc0eef3d2225342a4e2c7e182bf7501cd9ada6ad0150447d520f6d806
description: Provision the packages and permission sets, and turn on the Data Cloud, provider search, and scheduler features that Medicare Sales Flow uses.
products:
  - Health
release: "264"
---
# Get Your Org Ready to Use Medicare Sales Flow

Provision the packages and permission sets, and turn on the Data Cloud, provider search, and scheduler features that Medicare Sales Flow uses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d56090e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56090e63 ">To enable Data Pipeline:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56090e63 ">Data Pipelines Base User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56090e63 ">To use the Data Processing Engine</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56090e63 ">Data Cloud User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56090e63 ">To enable other settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56090e63 ">Health Cloud Foundation</td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- Make sure your org is provisioned with these add-on licenses.
    - DigitalInsuranceProductAdminAddon
    - DigitalInsProductAdminCCAddon
    - DigitalInsProductAdminPCAddon
    - DigitalInsuranceClaimManagementAddOn
    - DigitalInsurancePolicyAdminAddon
    - DigitalInsPolicyAdminCCAddon
    - DigitalInsPolicyAdminPCAddon
    - HealthCloudAddOn
    - HealthCloudForCmtyAddon
    - GenieDataPlatformStarter
    - SSOT

- [Set up Digital insurance.](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_setup.htm&language=en_US&type=5)

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select the Medicare sales user that you created in [Enable a Broker Account and Create a Partner User](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_enable_partner_user.htm&release=264.0.0&type=5 "To allow a broker to sign in through the partner site, first enable the broker account as a partner account and then create a partner user from the associated contact.").
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. Add **Data Cloud User** and **Data Pipelines Base User**, and then save your changes.
5. [Enable Data Pipelines](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_data_pipelines.htm&type=5&language=en_US) to support the Data Processing Engine functionality used by the Medicare Sales Flow.
6. [Enable Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US)
7. [Configure Provider Search](https://help.salesforce.com/s/articleView?id=ind.admin_enable_provider_search.htm&type=5&language=en_US) so that users can search for the required care provider information.
8. [Enable Salesforce Scheduler for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.turn_on_salesforce_scheduler_for_health_cloud.htm&type=5&language=en_US) so sales reps or partner users can schedule appointments.
9. Create a permission set associated with the Salesforce Scheduler permission set license.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **New**.
    3. Enter a label, API name, and description for your permission set.
        
        For example, Salesforce Scheduler Resource.
    4. For License, select **Salesforce Scheduler**, and then click **Save**.
    5. On the permission set overview page, under System, click **System Permissions**, and then click **Edit**.
    6. Select **Let a user be included in appointments in Salesforce Scheduler** to enable Medicare sales representatives or partner users to be included in scheduled appointments.
    7. Save your changes.
10. Assign the Salesforce Scheduler permission set to the medicare sales user or the partner user created. Assigning the permission set automatically assigns the associated permission set license.
    1. On the Salesforce Scheduler permission set overview page, click **Manage Assignments**, and then click **Add Assignments**.
    2. Select the Medicare Sales flow users, then click **Assign**.
11. Configure Salesforce Scheduler business data, including service territories, work types, work type groups, operating hours, and service resources. For more information, see [Set Up Salesforce Scheduler](https://developer.salesforce.com/docs/atlas.en-us.salesforce_scheduler_developer_guide.meta/salesforce_scheduler_developer_guide/uc11_setup_scheduler.htm)
12. If needed, [enable the Schedule Appointments Using Engagement Channels](https://help.salesforce.com/s/articleView?id=platform.ls_enable_schedule_appnt_using_engage_channels_setting.htm&type=5&language=en_US).
13. Open the Medicare opportunity, set the Price Book, and save your changes.