---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2884ae4c34ae5c7b49ca0440398c06f65ec61b164a842d197b91e40dedfff725
title: Prepare for System Integrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_prepare_system_integrations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_prepare_system_integrations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b5d248b3da06f5567f2f32c582380533024f0e84ffa86bc0a7dfb4f442236ff
description: For integrated appointment scheduling, connect athenahealth to Health Cloud. This requires enabling the athenahealth Integration Client and configuring the Appointment Scheduling Integration App for seamless data management.
products:
  - Health
release: "264"
---
# Prepare for System Integrations

For integrated appointment scheduling, connect athenahealth to Health Cloud. This requires enabling the athenahealth Integration Client and configuring the Appointment Scheduling Integration App for seamless data management.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61157e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61157e68 ">To use Health Cloud</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61157e68 ">Health Cloud Foundation permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61157e68 ">To manage MuleSoft Direct assets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61157e68 ">MuleSoft Administrator</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter MuleSoft in the Quick Find box, and then select **MuleSoft Direct**.
2. If prompted, enter your MuleSoft login credentials.
3. Enable the athenahealth Integration Client.
    1. In the Available Assets section of the MuleSoft Direct page, **Enable** the athenahealth Integration Client API.
    2. Enter a name, and select a business group, environment, and deployment target.
    3. Select **Next**.
    4. Enter your athenahealth Base URL, athenahealth Client Secret, and athenahealth Client ID.
    5. Enter a boolean value in Ignore Schedulable Permissions.
    6. Select **Proceed**.
    7. View the athenahealth Integration Client App from MuleSoft Exchange. From Settings, make a note of the app URL. You’ll need it when you enable the appointment scheduling integration app.
4. Enable the Appointment Scheduling Integration App.
    1. In the Available Assets section of the MuleSoft Direct page, select **Enable** for the Appointment Scheduling Integration - Application.
    2. Enter a name, and select a business group, environment, and deployment target.
    3. Select **Next**.
    4. Enter the athenahealth MuleSoft App URL, Client Secret, and Client ID.
        
        If you’re also using Epic or Cerner, enter those values as well. If you’re not using all three integrations (Epic, Cerner, and athenahealth) enter placeholder values in the fields for the integrations not used).
    5. Specify a primary EHR system.
    6. To save your changes, select **Proceed**.

#### See Also

- [Get Started with MuleSoft Direct for Health Cloud](https://developer.salesforce.com/docs/industries/health/guide/get-started-with-mulesoft-direct-integrations.html?_ga=2.205631888.2033994270.1749566192-533623580.1747936846)