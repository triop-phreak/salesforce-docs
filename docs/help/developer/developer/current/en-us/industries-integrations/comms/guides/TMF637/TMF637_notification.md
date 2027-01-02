---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3995535c7c24b64c199124a89fabfb1599ac2e5048460afaf1303268e5a81b7
title: TMF637 v4 Product Inventory Management - Outbound Notification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF637/TMF637_notification.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMF637_notification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cdff802f39d42a6f85c95e7d0cc3a7c2259ec6b322363a0c71fc3f8c85b449c
products:
  - Communications
---
# TMF637 v4 Product Inventory Management - Outbound Notification

Use TMF637 Outbound Notification API to retrieve product inventory information.
Outbound notifications are triggered for these events. They are triggered only for the parent entity (Asset entity).

- `/api/notification/productCreateEvent`
- `/api/notification/productAttributeValueChangeEvent`
- `/api/notification/productStateChangeEvent` (status field)

The user must configure the notification framework to detect CDC events and invoke the relevant TMF Open API implementations that generate the event payloads and forward them to the target systems configured within the API.

**note:** This API has been tested with an external system using TMF-aligned customizations. It may not include all optional fields and may not work out-of-the-box with your system. Customizations will likely be required. We recommend a thorough evaluation to ensure it meets your specific needs.

## Available In

This API is available in the managed package.

## Prerequisites

- MuleSoft License required: MuleSoft Direct for Communications Cloud (add-on for Communications Cloud) or MuleSoft Anypoint Base Subscription.
- Communications cloud license required: Communications Cloud Growth.
- Lifecycle Management license with AssetLifecycleManagementAddon.
- Org Perm check: IndustriesCPQService

## Assumptions

- The notification uses a fire-and-forget approach. Salesforce does not process or store the response in any objects. MuleSoft logs and tracks all received notifications.
- In alignment with TMF v4 standards for event notifications, the system sends the same payload, which includes the full product resource and the supported related sub-resources, for all events.
- Access to the target system is authenticated using the OAuth 2.0 Client Credentials grant type.
- In case of failure when invoking the target system endpoint, the request is retried up to three times, with a two second interval between attempts.
- TMF637 v4 Inbound API response may include optional fields. According to TMF specifications, if the outbound Event Notification payload contains unsupported optional parameters, the downstream system may reject it with a 4xx error. To avoid this, tailor the payload to include only the optional fields supported by the client.
- Salesforce and MuleSoft do not have a centralized event hub configured by default. Customers are responsible for setting up their own event hub to manage subscribers. Outbound notifications are generated and sent directly to a single, client-defined target endpoint.

Below is a summary of the change events supported for the Asset entity, along with the required configuration to trigger them through the notification framework.

**note:** When configuring Object Integration Definitions, use the exact `RelatedFieldName` values listed in the table below.

| TMF Resource | Salesforce Entity | Scenario <br> <div style="width:230px"></div>                               | changeEventType Supported | Notification Event Path                              | `RelatedFieldName`                                        |
| ------------ | ----------------- | --------------------------------------------------------------------------- | ------------------------- | ---------------------------------------------------- | --------------------------------------------------------- |
| Product      | Asset             | Creation of a new Asset                                                     | Create                    | `/api/notification/productCreateEvent`               | "RelatedFieldName":"vlocity_cmt\_\_AssetReferenceId\_\_c" |
|              |                   | Updates to attributes of an existing Asset record                           | Update                    | `/api/notification/productAttributeValueChangeEvent` | "RelatedFieldName":"vlocity_cmt\_\_AssetReferenceId\_\_c" |
|              |                   | Updates to the Asset.vlocity_cmt\_\_ProvisioningStatus\_\_c attribute | Update                    | `/api/notification/productStateChangeEvent`          | "RelatedFieldName":"vlocity_cmt\_\_AssetReferenceId\_\_c" |

## Sample Outbound Notification Request

This is a sample payload sent to the target system endpoint for the event Type: `ProductCreateEvent`.

**note:** The event notification payload is same for all three events (`ProductCreateEvent`, `ProductAttributeValueChangeEvent`, `ProductStateChangeEvent`). The `eventType` value will differ between the three events.

```
{
  "correlationId": "126-54f",
  "description": "ProductCreateEvent illustration",
  "domain": "Commercial",
  "eventId": "125",
  "eventTime": "2021-09-27T07:43:59.059Z",
  "eventType": "ProductCreateEvent",
  "priority": "1",
  "timeOccurred": "2021-09-27T07:43:59.059Z",
  "title": "ProductCreateEvent",
  "event": {
    "product": {
  "isBundle": "false",
  "isCustomerVisible": true,
  "productSpecification": {
      "id": "01tDp000000Ogk5IAC",
      "name": "Cisco Firepower789"
  },
  "productOffering": {
      "id": "01tDp000000OgkAIAS",
      "name": "Cisco Firepower789"
  },
  "orderDate": "2019-05-03",
  "productOrderItem": [
      {
          "productOrderId": "00000100",
          "orderItemAction": "Add",
          "orderItemId": "0000000001"
      }
  ],
  "description": "new desc",
  "id": "1b55a381-1782-56d6-a90a-2030798d6e4b",
  "name": "TMForum",
  "productSerialNumber": "xyz",
  "startDate": "2024-05-05",
  "status": "Active",
  "relatedParty": [
    {
        "id": "CD451791",
        "name": "Test Sh1",
        "@referredType": "Account"
    }
  ],
  "billingAccount": {
      "id": "001Dp000002RdyXIAS",
      "name": "TMForum"
  },
  "productPrice": [
      {
          "priceType": "One-time",
          "price": {
              "taxIncludedAmount": {
                  "value": 0.00000
              }
          },
          "name": "a3GDp000000LbKe"
      }
  ],
  "productCharacteristic": [
    {
        "name": "B2CCmex_ATTR_DATA_CHAR",
        "value": "25 GB",
        "valueType": "Text"
    },
    {
        "name": "B2CCmex_ATTR_HASDISCOUNT_CHAR",
        "value": "false",
        "valueType": "Checkbox"
    },
    {
        "name": "B2CCmex_ATTR_MMS",
        "valueType": "Number"
    },
    {
        "name": "B2CCmex_ATTR_PAYMENT_OPTION_CHAR",
        "value": "Prepaid",
        "valueType": "Picklist"
    },
    {
        "name": "B2CCmex_ATTR_SMS_CHAR",
        "value": "500",
        "valueType": "Text"
    },
    {
        "name": "B2CCmex_ATTR_TANGIBLE_CHAR",
        "value": "false",
        "valueType": "Checkbox"
    },
    {
        "name": "B2CCmex_ATTR_VOICE_CHAR",
        "value": "500",
        "valueType": "Text"
    }
  ]
}
}
}
```

## Outbound Event Notifications Field Mappings

| TMF Field     | TMF Type | Is it Mandatory ? | Supported | Mappings                                                                                |
| ------------- | -------- | ----------------- | --------- | --------------------------------------------------------------------------------------- |
| id            | string   | No                | TRUE      | Mule correlation Id                                                                     |
| eventId       | string   | No                | TRUE      | inputPayload.eventId                                                                    |
| eventTime     | string   | No                | TRUE      | inputPayload.commitTimestamp as UTC                                                     |
| eventType     | string   | No                | TRUE      | `ProductCreateEvent` or `ProductAttributeValueChangeEvent` or `ProductStateChangeEvent` |
| correlationId | string   | No                | TRUE      | inputPayload.correlationId                                                              |
| timeOccurred  | string   | No                | TRUE      | inputPayload.commitTimestamp as UTC                                                     |
| event.product | object   | Yes               | TRUE      | TMF637v4 Inbound response payload                                                       |

## Notification Handling for Sub-Resources in TMF637

- Sub-Resources with Parent-Mapped Attributes
  Fields from TMF sub-resources such as `RelatedParty`, `BillingAccount` and `ProductCharacteristic` are mapped to the parent Asset. Attribute change notifications must be configured on Asset and published to `/api/notification/productAttributeValueChangeEvent`. Separate configurations for these sub-resources are not required.
- Sub-Resource Changes Leading to Asset Creation
  For the TMF sub-resource `ProductOrderItem`, actions such as Modify or Change of Plan create new Asset entities. Notifications for these events must be configured to `/api/notification/productCreateEvent`. Similarly, updates to Product Offering or Product Specification also trigger new orders and asset creations, requiring notifications to the same endpoint.
