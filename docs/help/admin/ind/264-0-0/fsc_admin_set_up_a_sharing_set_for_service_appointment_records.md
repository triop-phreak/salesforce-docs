---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb9db1943a9503499a90a5932ae303c3d820192671a2ebb0c68bb181cb8a355f
title: Set Up a Sharing Set for Service Appointment Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_set_up_a_sharing_set_for_service_appointment_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_a_sharing_set_for_service_appointment_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05bca7000a55066c2bf10ff00d0e7ea030f0d7cb9f7c65e51b6d0f4c19cbf007
description: Give your portal users access to the Service Appointment records using a sharing set. A sharing set grants portal users access to a record associated with an account or contact that matches the user’s account or contact. You can grant access to records through access mapping, which defines access for each object in the sharing set.
products:
  - Financial Services
release: "264"
---
# Set Up a Sharing Set for Service Appointment Records

Give your portal users access to the Service Appointment records using a sharing set. A sharing set grants portal users access to a record associated with an account or contact that matches the user’s account or contact. You can grant access to records through access mapping, which defines access for each object in the sharing set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, and Unlimited editions where Financial Services Cloud license is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27976e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27976e54 ">To create or update sharing sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27976e54 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Settings**.
2. In the Sharing Sets related list, click **New**.
3. Enter a label for the sharing set.
4. In the Select Profiles section, select your cloned community user profile and click **Add**.
5. Under Select Objects, select **Service Appointment**, and then click **Add**.
6. In the Configure Access section, configure access for the selected profile and object.
    1. Next to Service Appointment, click **Set Up**.
    2. For User, select **Account**, for Target Service Appointment, select **Account**, and for Access Level, select **Read/Write**.
    3. Click **Update**.
7. Save your changes.