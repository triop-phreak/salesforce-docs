---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d1e2270f0476ac0180abc22967ca267d5a2762de787bdf2423d864cb2b9e140
title: Add Schedulable Object Picklist Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_add_schedulable_object_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_add_schedulable_object_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c798edfad45e177cd6cfd5d32dfbda4b48025a831feeb69f0c1bb7fcd5b1b38
description: Add the objects that Workforce Scheduling creates for on-site and field appointments to the schedulable object picklists on the Work Type object.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Add Schedulable Object Picklist Values

Add the objects that Workforce Scheduling creates for on-site and field appointments to the schedulable object picklists on the Work Type object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18589e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18589e64 ">To add schedulable object picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18589e64 ">Workforce Scheduling Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin, enable on-site scheduling, field scheduling, or both. Add values only for the scheduling methods enabled in your org.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_important.png)

Important The API name of each value must exactly match the API name of the object, for example, `ServiceAppointment`, not `Service_Appointment`. Workforce Scheduling uses the API name to identify the object. After adding the value, you can update the label so that your users can see the name they’re familiar with. For example: Service Appointment.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Click **Work Type**.
3. Click **Fields & Relationships**, and then select **On-Site Schedulable Object**.
4. In the On-Site Schedulable Object Picklist Values section, click **New**.
5. Enter each value on its own line:
    
    ```
    ServiceAppointment
    Interaction
    ```
    
    Each value becomes both the label and the API name.
6. Click **Save**.
7. Change the label of the Service Appointment value.
    1. Next to `ServiceAppointment`, click **Edit**.
    2. For **Label**, enter Service Appointment. Don’t change **API Name**.
    3. Click **Save**.
8. Return to **Fields & Relationships**, select **Field Schedulable Object**, and repeat steps 4–7 with these values:
    
    ```
    ServiceAppointment
    Visit
    ```

The values appear in each field’s picklist values list and are available when you create work types.