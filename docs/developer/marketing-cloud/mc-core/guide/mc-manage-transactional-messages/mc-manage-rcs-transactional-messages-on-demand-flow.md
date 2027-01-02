---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ade991c3cfbcefaa58becc06b79f930c977cabde9579593a6a454d189560444
title: Send RCS Transactional Messages Through On-Demand Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-transactional-messages/mc-manage-rcs-transactional-messages-on-demand-flow.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-rcs-transactional-messages-on-demand-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f8876810280d2ff2fd43c535e5561da46cb0a87e6d07b09b5b4cc7b5e91e7fc
products:
  - Marketing Cloud Next
---
# Send RCS Transactional Messages Through On-Demand Flow

Use API-triggered transactional messaging to send prioritized, personalized RCS messages, such as one-time passwords (OTPs) or order confirmations, from Marketing Cloud Next. By using REST API to invoke an on-demand flow, you can securely pass dynamic data at send time and deliver time-sensitive service communications exactly when they're needed.

**note:** To send RCS messages from your application without building a flow, use Direct Send APIs. See [Send RCS Transactional Messages Through Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-rcs.md).

## Prerequisites

Before you begin, make sure that you have:

- Permissions to create Apex classes, CMS RCS content, flows, and external client apps
- Ability to authenticate and invoke REST APIs
- A data source for personalization, such as an Apex class or a data graph from Data 360
- An RCS communication subscription. Transactional RCS messages require recipient consent to meet compliance requirements. If you manage consent in another Salesforce system or an external system, you can turn on **Bypass Consent** when you build the flow to skip the internal consent check. You're still responsible for managing consent.

**note:** Using a data graph as the personalization data source can increase the latency of your requests.

How you personalize determines which fields you send in the request: Apex-class personalization uses an object that's named after the flow's Apex resource, such as `customInput`, and Unified Individual personalization uses the top-level `IndividualID` field. See [Request Parameters](#request-parameters).

## Step 1: Set Up Data Sources for Personalization

To pass real-time personalization values into the RCS message at send time, define a data source that the flow and RCS message can reference.

### Create an Apex Class

In this example, an Apex class defines the input structure for personalization fields, such as first name and OTP code.

1. From Setup, in the Quick Find box, enter `Apex Classes`, and then select **Apex Classes**.
2. Click **New**.
3. Create an Apex class that defines the input variables required for the transactional message.
4. Save the class.

The Apex class exposes variables that are later mapped in the flow and populated through the REST API request.

**Example Apex class:**

```apex
public with sharing class FlowContactInfoAura {
    @AuraEnabled public String firstName { get; set; }
    @AuraEnabled public String otpCode { get; set; }
    @AuraEnabled public String ContactPointPhone { get; set; }
    @AuraEnabled public String IndividualId { get; set; }
}
```

## Step 2: Create Transactional RCS Content

Create transactional RCS content as CMS content and configure it with the correct data source.

1. Create the RCS message:
   1. Go to **Marketing App** > **Content**.
   2. Click **Add CMS Content** and select **RCS Message**.
   3. Select the message purpose and message type.
2. Connect the data source:
   1. For the RCS message, add a new data source and select **Apex Data Provider**.
   2. Choose the Apex class that you created.
3. Design the RCS message body:
   1. Insert merge fields, such as `firstName` or `otpCode`, from the Apex Data Provider.
   2. Save and publish the message.

CMS channels represent publishing endpoints such as RCS messages. Publish transactional RCS messages before you use them in a flow.

## Step 3: Configure the On-Demand Flow

The REST API calls the on-demand flow, which defines the send logic.

1. Create the flow:
   1. Go to the **Flow** tab and click **New**.
   2. Select **On-Demand Flow** (launched by REST API).
2. Add the Apex resource:
   1. In the Toolbox, click **New Resource**.
   2. Set **Resource Type** to **Variable**.
   3. Set **Data Type** to **Apex-Defined**.
   4. Select your personalization class as the **Apex Class**.
   5. Turn on **Available for Input**. Save the API Name of this resource. You use it as a field name in the REST API request body.
      For example, if you name this resource `customInput`, your request body includes a `customInput` field, as shown in [Step 4](#step-4-authenticate-and-trigger-the-flow-with-rest-api).
3. Add **Send RCS Message** as the first flow element and select the RCS Agent.
4. Select the published transactional RCS message.
   If you manage consent outside of Marketing Cloud Next, you can turn on **Bypass Consent** here.
5. Configure the sender.
6. Save and activate the flow.

## Step 4: Authenticate and Trigger the Flow with REST API

To invoke the flow, authenticate with OAuth, and then call the flow action endpoint.

### Create an External Client App

1. From Setup, in the Quick Find box, enter `External Client App`, and then select **External Client App Manager**.
2. Click **New External Client App**.
3. Enter a name for the app and a contact email address.
4. Enable **OAuth Settings**.
5. Enter a callback URL.
6. Add these OAuth scopes:
   - Full access (`full`)
   - Manage user data via APIs (`api`)
7. Save your changes.
8. After you save the app, open **Manage Consumer Details** and record the consumer key and consumer secret.

### Endpoint

Send a `POST` request to the flow action endpoint on your org's My Domain host. Replace `FLOW_API_NAME` with the API name of your on-demand flow.

```http
POST /services/data/v65.0/actions/custom/flow/FLOW_API_NAME
```

### Request Parameters

| Field                      | Required    | Description                                                                                                                                                                                                                                                                                                                                               |
| -------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `TelephoneNumber`          | Required    | The recipient's phone number in E.164 format.                                                                                                                                                                                                                                                                                                             |
| `ProcessingPriority`       | Required    | The send priority. Use `REAL_TIME` for time-sensitive messages such as OTPs. Use `NORMAL` when the message isn't urgent.                                                                                                                                                                                                                                  |
| `IndividualID` (top level) | Conditional | Required only when you personalize using a Unified Individual. If you personalize with an Apex class, omit this field.                                                                                                                                                                                                                                    |
| `customInput`              | Conditional | Required only if you set up personalization for the message. Omit it if your message has no personalization. When used, this field name isn't fixed. It's the API Name that you gave the Apex resource in the flow (Step 3). If you named that resource something else, use that name here instead. In this example, the resource is named `customInput`. |

### Request Example

This request sends the RCS message to one recipient with Apex-class personalization.

```json
{
  "inputs": [
    {
      "TelephoneNumber": "+911234567890",
      "ProcessingPriority": "REAL_TIME",
      "customInput": {
        "IndividualID": "003SG00000gojrNYAQ",
        "FirstName": "janedoe",
        "otpCode": "7000",
        "ContactPointPhone": "+11234567890"
      }
    }
  ]
}
```

**important:** Name the recipient number field `TelephoneNumber`. A different name, such as `MobileNumber`, isn't recognized, and the message fails to send.

### Response Example

```json
[
  {
    "actionName": "FLOW_API_NAME",
    "errors": null,
    "isSuccess": true
  }
]
```

If `isSuccess` is `false`, the `errors` array describes why the flow didn't run.

## See Also

- [Send RCS Transactional Messages Through Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-rcs.md)
- [Send Email Transactional Messages Through On-Demand Flow](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactional-messages-on-demand-flow.md)
