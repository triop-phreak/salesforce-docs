---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f3c352d5392ac538a30520cc720514a5652c0a47f31e93c306c4d5463694940
title: Cancel Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cancel_an_appointment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cancel_an_appointment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d90f2caca24dad85224a4c317d9e7ca6eb6e6868eed786783e786bcbf136f6a
description: Cancel a single appointment for a patient or cancel all of the appointments in a series at once.
products:
  - Health
release: "264"
---
# Cancel Appointments

Cancel a single appointment for a patient or cancel all of the appointments in a series at once.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84162e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84162e66 ">To cancel appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84162e66 ">Health Cloud Appointment Management</td>

          </tr>
        </tbody>
      </table>

1. To cancel a single appointment in an appointment list, click the action menu for the appointment, and then click **Cancel Appointment**.
    
    Your Salesforce admin configures the appointment list. Find it on an account or clinical service request page in the Service Appointments related list. Or find the Appointment List tab in the Appointment Management console.
2. To cancel all of the appointments in a series, from the App Launcher, find and select **Service Appointment Groups**. In the action menu for the service appointment group to cancel, click **Cancel All Appointments**.
    
    If you want to cancel appointments in the series that have already occurred, cancel them individually from the patient’s account page or a clinical service request page.