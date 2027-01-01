---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a19474f2610ffcb6455010a87a39a4bb507be7b60445474576fa485dfe417fc
title: Customize Event Types and Mark Events as Unique
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_create_event_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_create_event_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2465897eeee271ea474228e208b283948834fa360f32f9d1c4309ac6cafaa5f
description: To get a complete view of your patients’ health, add major events that shape their journey. If the default event types don’t address your needs, you can create additional event types, such as job loss, divorce, or chronic stress. You can also mark certain events as unique, and deactivate or reactivate the event types as needed.
products:
  - Health
release: "264"
---
# Customize Event Types and Mark Events as Unique

To get a complete view of your patients’ health, add major events that shape their journey. If the default event types don’t address your needs, you can create additional event types, such as job loss, divorce, or chronic stress. You can also mark certain events as unique, and deactivate or reactivate the event types as needed.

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
      </table>

Health Cloud offers the following event types: Birth, Graduation, Job, Marriage, Relocation, Car, Home, Baby, Diagnosis, Retirement. To add more event types, you can add new event type picklist values.

Some event types, like Birth, occur only once in a lifetime. To prevent users from accidentally creating more than one event of such an event type, mark the event type as unique. You can also deactivate event types that you don’t need, or reactivate inactive event types when needed.

1. From the object management settings for Person Life Event, go to **Fields & Relationships**.
2. Select **Event Type**.
3. Under Event Type Picklist Values, click **New**, and then add the new event types.
4. Save your changes.
5. If you want to disable an active event type, click **Deactivate** next to the value that you want to deactivate.
    
    To activate an inactive event type, under Inactive Values, click **Activate** next to the value.
6. To capture a once-in-a-lifetime event, click **Edit** next to the value that you want to mark as unique, and select the checkbox for Unique. Save your changes.

#### See Also

- [PersonLifeEvent](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_personlifeevent.htm)