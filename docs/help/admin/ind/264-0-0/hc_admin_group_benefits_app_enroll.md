---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36f957800e486cd1a1dc4365507d5d2133206a2bff08714d56e513231ec151b1
title: Configure the Group Benefits Enrollment Omniscript for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_group_benefits_app_enroll.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_benefits_app_enroll.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1300a1b7926e461ac8140f3dd8bc5087867ba010de1cabae9e1571fccc06ddc0
description: The Enrollment Omniscript for Group Benefits uploads group benefits plan enrollment data with census members and dependents. To use the Omniscript, customize the enrollment flow included in the Insurance Industries Extension managed package, and create a batch job to process bulk enrollment requests asynchronously. Then activate the Enrollment Omniscript. To meet specific business requirements, you can customize the Omniscript.
products:
  - Health
release: "264"
---
# Configure the Group Benefits Enrollment Omniscript for Health Cloud

The Enrollment Omniscript for Group Benefits uploads group benefits plan enrollment data with census members and dependents. To use the Omniscript, customize the enrollment flow included in the Insurance Industries Extension managed package, and create a batch job to process bulk enrollment requests asynchronously. Then activate the Enrollment Omniscript. To meet specific business requirements, you can customize the Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, the Insurance managed package, and the Insurance Industries Extension managed package</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d246339e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246339e66 ">To edit Omniscripts: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246339e66 ">Omnistudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

The Enrollment Omniscript for Group Benefits isn’t supported on Experience Cloud sites.

1. From Setup, in the Quick Find box enter Flows, then select **Flows**.
2. Click **Enrollment Flow**.
3. Click Save As, and then enter a label, API name, and description. Keep the rest of the flow elements as is. For information about the flow, see [Configure the Salesforce Flow for Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_salesforce_flow_for_enrollment.htm&language=en_US).
4. Activate the flow.
5. Create a batch job to process bulk enrollment requests asynchronously. For Execution Process, enter the name of your cloned enrollment flow. See [Create the Insurance Enrollment Batch Job for Asynchronous Bulk Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_create_insurance_enrollment_batch_job_asynchronous_enrollment_.htm&language=en_US).
6. If you haven’t already done so, give the standard user profile read access to profiles. See [Give Users Access to the Group Benefits App Components](https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_benefits_app_user_access.htm&release=264.0.0&type=5 "Give admins the required permissions to set up the app, and internal insurance sales agents the permissions required to use the app and its components.").
    
    Without this permission, the Omniscript step that enrolls members generates an error when attempting to access the Customer Community user profile.
7. From the App Launcher, find and select **OmniScripts**.
8. Click **GroupBenefits/Enrollment**, and then open the latest version of the Group Benefits Enrollment Omniscript.
9. Click **Activate Version**.