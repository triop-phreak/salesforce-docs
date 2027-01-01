---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f58a944ca31728517f3c4bbccf7762b0582732ebc7017bc5413769ed99e89859
title: Create a Custom Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_prepare_customoutput_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare_customoutput_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f32943bc3725f19706283a463755be63a841f7d124140e77ffcf86e2d72c0092
description: To ensure that your custom object’s records appear on your reps’ schedules in Salesforce Maps Advanced, create a custom event.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Create a Custom Event

To ensure that your custom object’s records appear on your reps’ schedules in Salesforce Maps Advanced, create a custom event.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11900e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11900e60 ">To customize settings and create and edit custom objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11900e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Packages, and then select **Installed Packages**.
2. Next to the Salesforce Maps package, click **Configure**.
3. Select **Routes & Schedule**, and then click **Custom Event**.
4. In the Create Custom Event Config window, select your custom object from the list, and then click **Confirm**.
5. On the Event Object Configuration page, configure these settings.
    
     
    | Setting | Description |
    | --- | --- |
    | Name | The name of the custom activity object as you want it to appear in Salesforce Maps Schedule. |
    | Scheduling Resource | The owner or assignee for custom activity records. Select a field that includes the ID of the owner or assignee, such as OwnerID. |
    | Event Name Field | The name of each custom activity record. |
    | Time Fields | The time configuration relevant to your custom activity object. Select **Use Start DateTime and End DateTime**. |
    | Start Date Time Field | The Salesforce field that represents the start date/time. |
    | End Date Time Field | The Salesforce field that represents the end date/time or duration. |
6. Turn on **Enabled**, and then save your work.

#### See Also

- [_Salesforce Help_: Set Up Schedules to Include Custom Activities](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_schedule_configure_custom_activities.htm&type=5&language=en_US)