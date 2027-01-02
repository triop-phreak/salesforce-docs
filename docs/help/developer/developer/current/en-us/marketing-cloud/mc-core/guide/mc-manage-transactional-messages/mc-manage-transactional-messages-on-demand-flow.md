---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4cb15e22edbf43f8d767e0fbcd33e73e44da6e4ac832a8d3b1bda213f1ac7bfe
title: Send Email Transactional Messages Through On-Demand Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-transactional-messages/mc-manage-transactional-messages-on-demand-flow.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactional-messages-on-demand-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6df1e7a844aae2caf862a2078328620599aead322db8913903b677d0d7e3e38
products:
  - Marketing Cloud Next
---
# Send Email Transactional Messages Through On-Demand Flow

Use API-triggered transactional messaging to send prioritized, personalized email messages, such as one-time passwords (OTPs) or order confirmations, from Marketing Cloud Next. By using REST API to invoke an on-demand flow, you can securely pass dynamic data at send time and deliver time-sensitive service communications exactly when they're needed.

**note:** To send transactional messages from your application without building a flow, use Direct Send APIs. See [Send Transactional Messages Through Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactions-messages-direct-send.md).

## Prerequisites

Before you begin, make sure that you have:

- Permissions to create Apex classes, CMS email content, flows, and external client apps
- Ability to authenticate and invoke REST APIs
- A data source for personalization, such as an Apex class or a data graph from Data 360

**note:** Using a data graph as the personalization data source can increase the latency of your requests.

## Step 1: Set Up Data Sources for Personalization

To pass real-time personalization values into the email at send time, define a data source that the flow and email can reference.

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
    @AuraEnabled public String ContactPointEmail { get; set; }
    @AuraEnabled public String IndividualId { get; set; }
}
```

## Step 2: Create Transactional Email Content

Create transactional email content as CMS content and configure it with the correct data source.

1. Create the Email:
   1. Go to **Marketing App** > **Content**.
   2. Click **Add CMS Content** and select **Email**.
   3. Open the email in **Email Builder**.
2. Connect the data source:
   1. In the Email Builder, add a new data source and select **Apex Data Provider**.
   2. Choose the Apex class that you created.
3. Design the email body:
   1. Insert merge fields, such as `firstName` or `otpCode`, from the Apex Data Provider.
   2. Set **Message Purpose** to **Transactional**.
   3. Save and publish the email.

CMS channels represent publishing endpoints such as email. Publish transactional emails before you use them in a flow.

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
      For example, if you name this resource `OTP`, your request body includes an `OTP` field, as shown in [Step 4](#step-4-authenticate-and-trigger-the-flow-with-rest-api).
3. Add **Send Email** as the first flow element.
4. Select the published transactional email.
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

### Request Example

This request sends the email to one recipient. The `OTP` object carries the personalization values that the Apex resource defines.

```json
{
  "inputs": [
    {
      "EmailAddress": "jen.doe@example.com",
      "IndividualID": "4001CD4A",
      "OTP": {
        "FirstName": "Jen",
        "otpCode": "4567"
      }
    }
  ]
}
```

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

- [Send Transactional Messages Through Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactions-messages-direct-send.md)
- [Send RCS Transactional Messages Through On-Demand Flow](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-rcs-transactional-messages-on-demand-flow.md)
