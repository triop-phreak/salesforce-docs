---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d0a798555db171b847c1424215e30479cd9a2e9832f492d2b145b0bebaaaf33
title: Assign Permission Sets to Partner Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_digital_health_insurance_assign_permission_sets_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_assign_permission_sets_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e7ddb655d5c91a809c734ecce1dbf891bb908914e1da4b23fa7cd48cc995888
description: Assign the appropriate permission sets to Digital Health insurance and Medicare Sales reps so that they can access the features required for their respective sales processes.
products:
  - Health
release: "264"
---
# Assign Permission Sets to Partner Users

Assign the appropriate permission sets to Digital Health insurance and Medicare Sales reps so that they can access the features required for their respective sales processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud, Digital Insurance, and Agentforce for Health
                Cloud add-on licenses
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d169776e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169776e64 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169776e64 ">Manage Profiles and Permission Sets </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169776e95">USER PERSONA</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169776e98">PERMISSION SETS REQUIRED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d169776e95 ">DHI Partner User</td>

            <td data-label="PERMISSION SETS REQUIRED" class="slds-cell-wrap" style="vertical-align:top;" headers="d169776e98 ">
              <p>Partner Group Benefit User</p>
              <p>Digital Health Insurance Partner
                Community</p>
              <p>Digital Insurance Group Enrollment Partner Community</p>
              <p>Digital Insurance
                Product Administration Runtime</p>
              <p>Salesforce Pricing Run time User</p>
              <p>Product Catalog
                Management Viewer</p>
              <p>Rate Management: Run Time User</p>
              <p style="margin-bottom:0;">Digital Insurance Group Census
                Quote Contract Management</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="USER PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d169776e95 ">Medicare Sales Partner User</td>

            <td data-label="PERMISSION SETS REQUIRED" class="slds-cell-wrap" style="vertical-align:top;" headers="d169776e98 ">
              <p>Digital Health Insurance Partner Community</p>
              <p>Digital Insurance Group Enrollment
                Partner Community</p>
              <p>Digital Insurance Policy Administration</p>
              <p>Digital Insurance
                Product Administration Runtime</p>
              <p>Health Cloud Foundation</p>
              <p>Medicare Sales for
                Digital Health Insurance - Community User</p>
              <p>Price and Tax Calculations on Quotes for
                Partner Community License</p>
              <p>Product Catalog Management Viewer</p>
              <p>Rate Management:
                Run Time User</p>
              <p>Salesforce Pricing Run Time User</p>
              <p style="margin-bottom:0;">Salesforce
                Scheduler</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select the DHI partner user that you created in [Enable a Broker Account and Create a Partner User](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_enable_partner_user.htm&release=264.0.0&type=5 "To allow a broker to sign in through the partner site, first enable the broker account as a partner account and then create a partner user from the associated contact.").
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. Under Available Permission Sets, select each permission set for DHI Partner User, and then click **Add**.
5. Save your changes.
6. Select the Medicare sales user that you created in that same topic.
7. In the Permission Set Assignments related list, click **Edit Assignments**.
8. Under Available Permission Sets, select each permission set for Medicare Sales Partner User, and then click **Add**.
9. Save your changes.