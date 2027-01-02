---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 322747e87ad623f8600912de909aacffda57bf9b39b023152fb8ee4839552d2d
title: Inbound Notification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF622/TMF622_inbound.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMF622_inbound.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9a8601861ff2a26bc5e47911931c6629bba4418c4efa8872d3e89e3f398f4a9
products:
  - Communications
---
# Inbound Notification

An Inbound Notification is a communication or event that originates from an external system and is sent to a receiving system (like Salesforce) to notify it about some change, event, or update that requires action. These notifications allow systems to be event-driven, meaning they can automatically react to changes without needing constant polling or manual updates.

In the context of Salesforce, an Inbound Notification typically involves an external system (for example, an Order Management System, Customer Service System, or third-party application) sending updates to Salesforce. These updates might include changes to records such as order status, customer details, or inventory levels.

For Summer'25, the Inbound Notification system updates the order status in Salesforce. When the order status changes, a notification event can be pushed to Salesforce through the exposed inbound endpoint. The system then accepts the event and returns a 200 response code to the sender.

### Notification Event Structure

This is the sample notification event.

```
{
    "eventId": "001",
    "eventType": "ProductOrderStateChangeEvent",
    "event": {
        "productOrder": {
            "id": "00000407",
            "state": "Activated"
        }
    }
}
```

### Inbound Event Notifications Field Mappings

| TMForum Field      | Field Type | Is Mandatory by TMForum | TMForum Description        | Salesforce Mapping |
| ------------------ | ---------- | ----------------------- | -------------------------- | ------------------ |
| eventId            | String     | Yes                     | Event Id                   | -                  |
| eventType          | String     | Yes                     | Description of event type  | -                  |
| productOrder       | Object     | No                      | Order details              | Order              |
| productOrder.id    | String     | Yes                     | Unique identifier of Order | Order.OrderNumber  |
| productOrder.state | String     | Yes                     | State of the Order         | Order.Status       |
