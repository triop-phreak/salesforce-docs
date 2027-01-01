---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 434f7ead1674a82eaef4837009405ecc8e52313e321e39deb0c2c9547516ee7a
title: Automatically Refresh the Patient Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_console_automate_refreshing_the_patient_card_with_a_platform_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_console_automate_refreshing_the_patient_card_with_a_platform_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab9cfe3ec75b4294ed1b5e39feb4be507bdaffeb22c388b2db0898fb2bb03f24
description: It’s critical to display the most recent clinical information about a patient on the Patient Card. Create an Apex trigger that refreshes the Patient Card whenever data is updated.
products:
  - Health
release: "264"
---
# Automatically Refresh the Patient Card

It’s critical to display the most recent clinical information about a patient on the Patient Card. Create an Apex trigger that refreshes the Patient Card whenever data is updated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d227396e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d227396e60 ">To edit platform event definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d227396e60 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d227396e60 ">To define an Apex trigger:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d227396e60 ">Author Apex</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note You can also refresh fields in the Patient Card by using the HC Platform Event as a component in a flow.

Create a trigger for each object that has fields to refresh on the Patient Card. This example creates a trigger that refreshes fields from the EHR Patient object.

1. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/gear.png), then click **Developer Console**.
2. In the Developer Console, click **File** | **New** | **Apex Trigger**.
3. Enter EhrPatientTrigger for the trigger name.
4. Select **HealthCloudGA \_EhrPatient\_\_c** for the sObject.
5. Click **Submit**.
6. Replace the default code with the sample code provided in the example.
7. Save your work.
8. To test the trigger, navigate to a patient record and update one of the fields that appears on the Patient Card. Then, verify that the Patient Card displays the new value.
9. Repeat these steps to refresh fields on the Patient Card that come from other objects.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_example.png)

Example

This trigger fires after update, after insert, and after delete. The trigger uses the `HCPlatformEvent` with the event type of `PatientCardDataRefresh`.

```java
trigger EhrPatientTrigger on HealthCloudGA__EhrPatient__c (after update, after insert, after delete) {
    HealthCloudGA__HCPlatformEvent__e hcEvent = new HealthCloudGA__HCPlatformEvent__e(HealthCloudGA__Event_Type__c = 'PatientCardDataRefresh');
    // Call method to publish events
    Database.SaveResult sr = EventBus.publish(hcEvent);
    // Inspect publishing result
    if (sr.isSuccess()) {
        System.debug('Successfully published event.');
    } else {
        for(Database.Error err : sr.getErrors()) {
            System.debug('Error returned: ' +
                         err.getStatusCode() +
                         ' - ' +
                         err.getMessage());
        }
    }

}
```

#### See Also

- [_Salesforce Help_: Define Apex Triggers](https://help.salesforce.com/s/articleView?id=platform.code_define_trigger.htm&type=5&language=en_US)
- [_Salesforce Help_: Define and Manage Platform Events](https://help.salesforce.com/s/articleView?id=platform.code_define_trigger.htm&type=5&language=en_US)
- [_Salesforce Help_: Publishing Platform Events](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_publish.htm)