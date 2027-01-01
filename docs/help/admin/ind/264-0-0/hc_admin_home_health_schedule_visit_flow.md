---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8562c8b1c9ac793a4ddbc0f468e0ec9bc5266407c2d67aabb5b709b22214e1cf
title: Activate the Schedule Home Healthcare Visit Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_schedule_visit_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_schedule_visit_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97de1c2aaf84f04b42c8e0e474b02a5ac6f8fe40f770fae9792cdf0763387792
description: Optimize the patient self-scheduling process and help your schedulers to easily schedule visits based on patient requests by setting up the Schedule Home Healthcare Visit flow. Simply activate the latest version of the flow and you’re done.
products:
  - Health
release: "264"
---
# Activate the Schedule Home Healthcare Visit Flow

Optimize the patient self-scheduling process and help your schedulers to easily schedule visits based on patient requests by setting up the Schedule Home Healthcare Visit flow. Simply activate the latest version of the flow and you’re done.

### Required Editions

When your schedulers approve a patient request for scheduling a new visit, the Schedule Home Healthcare Visit flow auto populates the visit details from the patient’s request. This automation helps your schedulers to save time, avoid manual errors, and focus on patient care continuity.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54988e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54988e63 ">To activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54988e63 ">
              <p style="margin-bottom:0;">Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Complete these steps only if you’ve customized and activated an earlier version of the flow in your org. Otherwise, no action is required from your end because the latest version of the flow is active, by default.

1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Find and select the Schedule Home Healthcare Visit flow.
3. Review the flow’s elements and attributes. Update the elements only if you need to customize the flow further.
4. Save your changes and activate your flow.

The flow is ready for scheduling home visits for patient requests.

#### See Also

- [_Salesforce Help_: Home Health Portal for Patients](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_patient.htm&type=5&language=en_US)
- [_Salesforce Help_: Request a New Home Visit](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_patient_schedule_request.htm&type=5&language=en_US)