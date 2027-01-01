---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 725e8d629bf178976971b5fe7ac9e17cc2f7f56145b48d87901b978e7837be72
title: Verify Prerequisites for Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_prerequisites_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_prerequisites_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 950bcf8a9322db9968866acb57c585c07a01d0a07a2dc83abd24e3dd5d8f056d
description: Ensure that patients receive the most appropriate care based on prerequisites such as their age and medical history. Build a prerequisite check flow that determines a patient's eligibility for a visit type, and then link your flow to a visit type. A prerequisites check in the scheduling workflow alerts schedulers and can prevent them from booking appointments if the patient doesn’t meet the required criteria.
products:
  - Health
release: "264"
---
# Verify Prerequisites for Appointments

Ensure that patients receive the most appropriate care based on prerequisites such as their age and medical history. Build a prerequisite check flow that determines a patient's eligibility for a visit type, and then link your flow to a visit type. A prerequisites check in the scheduling workflow alerts schedulers and can prevent them from booking appointments if the patient doesn’t meet the required criteria.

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
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36087e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36087e68 ">To use Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36087e68 ">Health Cloud Foundation permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36087e68 ">To create and edit a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36087e68 ">Manage Flow permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36087e68 ">To schedule appointments with prerequisite checks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36087e68 ">Run Flow permission</td>

          </tr>
        </tbody>
      </table>

To get started faster, clone and customize the Check Appointment Prerequisites flow included with Health Cloud. This flow determines whether a patient meets the age requirements for an appointment. It includes customizable warning messages and errors to indicate that an appointment can’t be booked.

To incorporate complex logic into your flow, invoke a Context Service action or a Business Rules Engine lookup table or expression set.

Users who schedule multi-resource appointments need Read access to the Work Type Code Set Bundle object’s Flow Name and Prerequisites Check fields.

1. Build a prerequisite check flow.
    1. From Setup, find and select **Flows**.
    2. To clone the prebuilt flow, click **Check Appointment Prerequisites**, and then click **Save As New Flow**. Or, to create a flow from scratch, click **New Flow**.
    3. Add and customize flow resources and elements to suit your business needs. Include decision paths that enforce prerequisite rules and messaging for flow users.
    4. Save and activate the flow.
2. Link your flow to a visit type.
    1. From the App Launcher, find and select **Work Type Code Set Bundles**. Then click the work type code set bundle for the visit type that has prerequisites.
    2. Select **Prerequisites Check**.
    3. For Flow Name, specify the name of your prerequisite check flow.

#### See Also

- [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)
- [_Business Rules Engine Help_: Flow](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine_integration_flow.htm&type=5&language=en_US)
- [_Context Service Help_: Flow](https://help.salesforce.com/s/articleView?id=ind.context_service_flow.htm&language=en_US)