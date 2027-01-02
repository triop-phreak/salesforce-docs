---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfccda555af4dc5d337c6b077009058bc800f863a816e640c5bf984c87afabfe
title: TMF632 v4 Party Management - Outbound Notification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF632/TMF632_notification.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMF632_notification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b65e0b3ff7431ca618316d37f91b0ad79f9d77ad1df44111d0ef6f28c29d899
products:
  - Communications
---
# TMF632 v4 Party Management - Outbound Notification

Use TMF632 Outbound Notification API for party management tasks such as creation, update, and event notification.
Party can be an individual or an organization that has any kind of relation with the enterprise. Party is created to record individual or organization information before the assignment of any role.
Party API manages the data resources such as Individual and Organization.
Currently, the API is used to manage Individual resource that represents a single human being (man, woman, or child). This can include customers, employees, or any other person the organization needs to store information about.
Outbound notifications can be configured to be triggered for change events on the parent entity (Contact) as well as for relevant sub-resources, see [Supported Sub-Resources for TMF Outbound Notifications](#supported-sub-resources-for-tmf-outbound-notifications) for the list of supported sub-resources in scope.

- `/api/notification/individualCreateEvent`
- `/api/notification/individualStateChangeEvent` (status field)
- `/api/notification/individualAttributeValueChangeEvent`

The user must configure the notification framework to detect CDC events and invoke the relevant TMF Open API implementations that generate the event payloads and forward them to the target systems configured within the API.

**note:** This API has been tested with an external system using TMF-aligned customizations. It may not include all optional fields and may not work out-of-the-box with your system. Customizations will likely be required. We recommend a thorough evaluation to ensure it meets your specific needs.

## Available In

This API is available in the managed package and Salesforce platform.

## Prerequisites

- MuleSoft License required: MuleSoft Direct for Communications Cloud (add-on for Communications Cloud) or MuleSoft Anypoint Base Subscription.
- Communications cloud license required: Communications Cloud Growth.

## Assumptions

- The notification uses a fire-and-forget approach. Salesforce does not process or store the response in any objects. MuleSoft logs and tracks all received notifications.
- In alignment with TMF v4 standards for event notifications, the system sends the same payload, which includes the full individual resource and the supported related sub-resources, for all events.
- Access to the target system is authenticated using the OAuth 2.0 Client Credentials grant type.
- In the case of a failure when invoking the target system endpoint, the request is retried up to three times, with a two second interval between attempts.
- TMF632 v4 Inbound API response may include optional fields. According to TMF specifications, if the outbound Event Notification payload contains unsupported optional parameters, the downstream system may reject it with a 4xx error. To avoid this, tailor the payload to include only the optional fields supported by the client.
- For the POST payload sent to the external system, ensure that generated response includes only the optional parameters that are supported to prevent a 4xx error response.
- Salesforce and MuleSoft do not have a centralized event hub configured by default. Customers are responsible for setting up their own event hub to manage subscribers. Outbound notifications are generated and sent directly to a single, client-defined target endpoint.
- The Allow users to relate a contact to multiple accounts feature enables a single contact to be associated with multiple accounts through the `AccountContactRelation` object in Salesforce. Since this feature is disabled by default, the `contactToMultipleAccountsEnabled` query parameter must only be set to `true` when the feature is enabled, and only during the creation of integration definitions.

  ![Contact Multiple Accounts 632](https://developer.salesforce.com/media/contact_multiple_acc_632.png "Contact Multiple Accounts 632")

The following table summarizes the change events supported for the Contact entity, along with the required configurations to trigger them through the Notification Framework.

**important:** When configuring Object Integration Definitions, ensure you use the exact `RelatedFieldName` values provided in the table below.

| TMF Resource | Salesforce Entity | Scenario <br> <div style="width:230px"></div> | changeEventType Supported <br> <div style="width:230px"></div> | Notification Event Path                                 | RelatedFieldName        |
| ------------ | ----------------- | --------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------- | ----------------------- |
| Individual   | Contact           | Creation of a Contact record                  | Create                                                         | `/api/notification/individualCreateEvent`               | "RelatedFieldName":"Id" |
|              |                   | Updates to attributes of a Contact record     | Update                                                         | `/api/notification/individualAttributeValueChangeEvent` | "RelatedFieldName":"Id" |

**note:** The core entity does not include a dedicated status field. This API is designed for the core model (not the managed package), so the status is set to "initialized". To enable event notifications based on a custom status, a custom status field must be created and maintained. Additionally, the Salesforce Notification Framework subscription should be configured, and the Mule API updated to include this field in the outbound notification payload.

## Sample Outbound Notification Request

This is a sample payload sent to the target system endpoint for the event Type: `IndividualCreateEvent`.

**note:** The event notification payload is same for all three events (`IndividualCreateEvent`, `IndividualStateChangeEvent`, `IndividualAttributeValueChangeEvent`). The `eventType` value will differ between the three events.

```
{
  "id": "d35161e0-e2ec-11ef-8c9a-02bec51f016d",
  "eventId": "string",
  "eventTime": "2025-02-07T06:04:20.966Z",
  "eventType": "IndividualCreateEvent",
  "correlationId": "0001ade9-3f74-0b99-dbc4-42e73424b774-1",
  "timeOccurred": "2025-02-07T06:04:20.966Z",
  "event": {
   "individual": {
      "birthDate": "1978-04-23T00:00:00.000Z",
      "familyName": "Johnson",
      "fullName": "Robert William Johnson",
      "gender": "Male",
      "givenName": "Robert",
      "legalName": "Robert William Johnson",
      "title": "Mr",
      "status": "initialized",
      "contactMedium": [
        {
          "mediumType": "MailingAddress",
          "characteristic": {
            "city": "Boston",
            "country": "USA",
            "postCode": "02108",
            "stateOrProvince": "MA",
            "street1": "25 State Street"
          }
        },
        {
          "mediumType": "OtherAddress",
          "characteristic": {
            "city": "Chicago",
            "country": "USA",
            "postCode": "60601",
            "stateOrProvince": "IL",
            "street1": "123 Michigan Avenue"
          }
        },
        {
          "mediumType": "Phone",
          "characteristic": {
            "phoneNumber": "+13125557890"
          }
        },
        {
          "mediumType": "MobilePhone",
          "characteristic": {
            "phoneNumber": "+16175551234"
          }
        },
        {
          "mediumType": "Email",
          "characteristic": {
            "emailAddress": "robert.johnson@example.com"
          }
        },
        {
          "mediumType": "Fax",
          "characteristic": {
            "faxNumber": "+16175552345"
          }
        },
        {
          "mediumType": "HomePhone",
          "characteristic": {
            "phoneNumber": "+16175553456"
          }
        },
        {
          "mediumType": "OtherPhone",
          "characteristic": {
            "phoneNumber": "+16175554567"
          }
        },
        {
          "mediumType": "AssistantPhone",
          "characteristic": {
            "phoneNumber": "+16175555678"
          }
        }
      ],
      "relatedParty": [
        {
          "id": "002xx000005AcbXYZ",
          "name": "Tech Solutions Inc.",
          "role": "employer",
          "referredType": "Customer"
        }
      ]
    }
  }
}
```

## Outbound Event Notifications Field Mappings

| TMF Field        | TMF Type | Is it Mandatory ? | Supported | Mappings                                                                                          |
| ---------------- | -------- | ----------------- | --------- | ------------------------------------------------------------------------------------------------- |
| id               | string   | No                | TRUE      | Mule correlation Id                                                                               |
| eventId          | string   | No                | TRUE      | inputPayload.eventId                                                                              |
| eventTime        | string   | No                | TRUE      | inputPayload.commitTimestamp as UTC                                                               |
| eventType        | string   | No                | TRUE      | "IndividualCreateEvent" or "IndividualAttributeValueChangeEvent" or "IndividualStateChangeEvent " |
| correlationId    | string   | No                | TRUE      | inputPayload.correlationId                                                                        |
| timeOccurred     | string   | No                | TRUE      | inputPayload.commitTimestamp as UTC                                                               |
| event.individual | object   | Yes               | TRUE      | The mappings details for the Individual resource.                                                 |

## Supported Sub-Resources for TMF Outbound Notifications

This section outlines the sub-resources within TMF632 for which outbound notifications can be configured for create, update, and delete operations.

**note:** - Refer to [Assumptions](#assumptions) section for essential configuration guidelines and design assumptions required to enable TMF outbound notifications on these sub-resources.
- The TMF sub-resource ContactMedium is mapped to attributes of the parent Salesforce Contact entity. To enable notifications for changes to ContactMedium attributes, create the corresponding Object Integration Definition on the Contact entity. Set the RelatedFieldName to `Id` to reference the Contact entity’s identifier.
- For each sub-resource listed below, use the RelatedFieldName specified in the table to configure the Object Integration Definition mappings. This ensures that the Salesforce Notification Framework triggers notifications accurately for the corresponding change events.

For each sub-resource listed below, use the RelatedFieldName specified in the table to configure the Object Integration Definition mappings. This ensures the Salesforce Notification Framework triggers notifications accurately for the corresponding change events.

**TMF Sub-resource: RelatedParty  
Salesforce entity: AccountContactRelation** (applicable when the `Allow users to relate a contact to multiple accounts` feature is enabled).

| TMF Resource | Salesforce Entity      | Scenario <br> <div style="width:230px"></div>                            | changeEventType Supported <br> <div style="width:230px"></div> | NotificationEvent Path                                  | RelatedFieldName                 |
| ------------ | ---------------------- | ------------------------------------------------------------------------ | -------------------------------------------------------------- | ------------------------------------------------------- | -------------------------------- |
| relatedParty | AccountContactRelation | A new account is linked to an existing contact record.                   | Create                                                         | `/api/notification/individualAttributeValueChangeEvent` | `"RelatedFieldName":"ContactId"` |
|              |                        | Updates are made to an account already associated with a contact record. | Update                                                         | `/api/notification/individualAttributeValueChangeEvent` | `"RelatedFieldName":"ContactId"` |
|              |                        | An existing account is removed from a contact record                     | Delete                                                         | `/api/notification/individualAttributeValueChangeEvent` | `"RelatedFieldName":"ContactId"` |

### Sample Notification Framework Payload Request

Below is a sample payload when a new Account is associate with a Contact.

```
QueryParamter : “contactToMultipleAccountsEnabled = true"

 [

{
  "entityId": "07kLT000000BrFVYA0",
  "entityName": "AccountContactRelation",
  "eventId": "00000919-6881-2a4c-a19d-59030ed936d9_1",
  "commitTimestamp": 1750390429000,
  "commitNumber": 1750390429795262466,
  "correlationId": "00000919-6881-2a4c-a19d-59030ed936d9",
  "changedFields": {
    "LastModifiedDate": "Fri Jun 20 03:33:49 GMT 2025",
    "AccountId": "001LT00000dmmlRYAQ",
    "CreatedById": "005LT000006GmRpYAK",
    "IsActive": "true",
    "CreatedDate": "Fri Jun 20 03:33:49 GMT 2025",
    "ContactId": "003LT000003hKGHYA2",
    "IsDirect": "false",
    "CurrencyIsoCode": "USD",
    "LastModifiedById": "005LT000006GmRpYAK"
  },
  "changeEventType": "Create",
  "enrichedFields": {
    "ContactId": "003LT000003hKGHYA2"
  }
}
]
```

**note:** When the `Allow users to relate a contact to multiple accounts` feature is disabled, changes to a contact’s associated account must be captured by configuring the Object Integration Definitions to listen for update events on the `Contact.AccountId` field.
