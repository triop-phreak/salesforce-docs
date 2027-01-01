---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96302a0d09f03cc6c32807e15522adbcfc92bc043992c4a81c341b06d05143be
title: Set Up Dependent Home Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_set_up_dependent_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_set_up_dependent_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46e198ad1af3d30dbc2d2b48f7e8a4ee1c7959058bc4d03abf649d10d54ec7d5
description: Enable your home health agency to support dependent visits where two care resources cater to the same patient at the same time. Dependent visits provide care continuity to patients and help improve their overall health outcomes.
products:
  - Health
release: "264"
---
# Set Up Dependent Home Visits

Enable your home health agency to support dependent visits where two care resources cater to the same patient at the same time. Dependent visits provide care continuity to patients and help improve their overall health outcomes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d198698e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d198698e60 ">To set up dependent visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d198698e60 ">Field Service Admin Permission Set</td>

          </tr>
        </tbody>
      </table>

When your scheduler creates a visit, the Schedule Home Healthcare Visit flow works in the background and identifies the number of work types associated with the patient’s service request. Then, the flow automatically determines the number of care resources and the skills required for the patient’s visit. Accordingly, Home Health schedules either a single visit or two dependent visits for the same start time and assigns care resources with matching skills. Your schedulers save the time and effort involved in individually scheduling each visit.

Home Health creates a care service visit record for each visit that also captures the relationship between the two.

To support dependent visit scheduling, enable Field Service’s Complex Work option. You can use complex work to link dependent visits together so that multiple resources can cater to a patient at the same time.

1. From the App Launcher, find and open the Field Service Admin app, and then click the **Field Service Settings** tab.
2. Click **Scheduling**, and then make sure **General Logic** is selected.
3. Under Complex Work, select **Enable complex work**.
4. Save your changes.

Next, to link the visits, clone and activate the Create Home Visit Dependency flow.

#### See Also

- [_Salesforce Help_: Schedule Dependent Visits with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_schedule_dependent_visits.htm&type=5&language=en_US)