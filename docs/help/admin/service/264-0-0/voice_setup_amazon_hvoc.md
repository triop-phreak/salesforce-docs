---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 569a278cec8adcb212dc72bf8c4ee900f3b2e2843685e0f194887d19b47a1772
title: Reach Your Customers Using High-Volume Outbound Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_setup_amazon_hvoc.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_setup_amazon_hvoc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c48fee31ef01c17440b29780ebdce3257aa4a29648f47f1e9aae16a0639f95b7
description: Don’t waste time or money on another tool to handle your outbound calls to prospects and customers. Instead, contact millions of people with Amazon Connect Outbound Campaigns. For example, use this feature to remind customers about service appointments, deliveries, and payments due. Or use it to market new products and services.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Reach Your Customers Using High-Volume Outbound Calls

Don’t waste time or money on another tool to handle your outbound calls to prospects and customers. Instead, contact millions of people with Amazon Connect Outbound Campaigns. For example, use this feature to remind customers about service appointments, deliveries, and payments due. Or use it to market new products and services.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important Although Salesforce Voice uses Amazon Connect Outbound Campaigns, which supports calls, texts, and emails, Salesforce Voice supports calls only.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note This method for setting up Outbound Campaigns doesn't support advanced dialing modes such as Predictive and Progressive Dialing, which use AI to automatically manage the calling rate based on real-time rep availability. Predictive and Progressive Dialing are only available for [Outbound Campaigns configured with customer profiles](https://help.salesforce.com/s/articleView?id=service.voice_outbound_camp.htm&type=5&language=en_US).

1. **[Enable High-Volume Outbound Calls](https://help.salesforce.com/s/articleView?id=service.voice_setup_amazon_hvoc.htm&release=264.0.0&type=5)**  
    Before you can use High-Volume Outbound Calls in Salesforce Voice with Telephony Providers (formerly Service Cloud Voice), you must enable it in Salesforce and your Amazon Connect instance.
2. **[Create a Contact Flow to Transfer High-Volume Outbound Calls](https://help.salesforce.com/s/articleView?id=service.voice_setup_amazon_hvoc.htm&release=264.0.0&type=5)**  
    When a human answers your outbound call, transfer the call to a rep. To set up the transfer, create a contact flow in Amazon Connect.
3. **[Create an Autolaunched Flow to Make the Calls](https://help.salesforce.com/s/articleView?id=service.voice_setup_amazon_hvoc.htm&release=264.0.0&type=5)**  
    To make the outbound calls, create an autolaunched flow that calls each phone number in a list. To call a number, add an SCV Outbound Call action to the flow. To perform the action on each phone number in the list, add a Loop element to the flow.
4. **[Get the Phone Numbers and Start the Flow](https://help.salesforce.com/s/articleView?id=service.voice_setup_amazon_hvoc.htm&release=264.0.0&type=5)**  
    Get the list of phone numbers to call, and then trigger the autolaunched flow that makes the outbound calls. Set up this process using whatever method you prefer. For example, you can set up this process using an Apex class, the Marketing Cloud Engagement API, or a third-party API.

## Enable High-Volume Outbound Calls

Before you can use High-Volume Outbound Calls in Salesforce Voice with Telephony Providers (formerly Service Cloud Voice), you must enable it in Salesforce and your Amazon Connect instance.

1. Verify that the outbound campaigns feature is available in your Amazon Connect region. See [Availability of Amazon Connect services by Region: Outbound Campaigns](https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#campaigns_region).
2. To make high-volume outbound calls, contact Amazon Web Services to increase the service quota for outbound campaigns based on your requirements. See [Amazon Connect Service Quotas](https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html).

## Create a Contact Flow to Transfer High-Volume Outbound Calls

When a human answers your outbound call, transfer the call to a rep. To set up the transfer, create a contact flow in Amazon Connect.

For example, you can add a “Check call progress” block to the flow to check if an answering machine or a human picks up the call. If a human picks up the call, transfer the call to a rep via the specified queue. If an answering machine picks up the call, leave a message using the “Play prompt” block and then disconnect the call.

![This contact flow transfers answered calls to a human and plays a message if the answering machine picks up the call.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_amazon_contact_flow_hvoc.png)

#### See Also

- [_Salesforce Voice with Telephony Providers Implementation Guide_: Amazon Connect Flows](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_contact_flows.htm)
- [_Salesforce Voice with Telephony Providers Implementation Guide_: AWS Lambda Functions](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_lambda_overview.htm)

## Create an Autolaunched Flow to Make the Calls

To make the outbound calls, create an autolaunched flow that calls each phone number in a list. To call a number, add an SCV Outbound Call action to the flow. To perform the action on each phone number in the list, add a Loop element to the flow.

1. In Flow Builder, create the autolaunched flow.
2. Create text variables for the required inputs. Mark each variable as available for input. In the next step, you provide these input values.
    
     
    | Input | Description |
    | --- | --- |
    | Contact Center Id | ID of your Salesforce contact center. Get this value from Salesforce. |
    | Contact Flow Id | The ID of the contact flow–not the full ARN. Get this value from your Amazon Connect instance. Use the ID of the contact flow that you created in the previous step. |
    | Customer Phone Number | The phone number that you want to call. |
    | Outbound Phone Number | The phone number used to make the outbound call, such as your Customer Service phone number claimed by your Amazon Connect Instance. Get this value from your Amazon Connect instance. |
    | Queue Id | The ID of the queue to which you want to transfer these outbound calls. For the value, you can use the Salesforce queue ID or AWS Connect Queue ARN. If you provide the Salesforce queue ID, provide the queue ID, not the queue name. If you provide the AWS Connect Queue ARN, provide the full queue ARN. |
    
    For example, create a variable for the contact center ID. For information about creating variable resources in a flow, see [Flow Resources](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources.htm&type=5&language=en_US).
    
    ![The variable stores the contact center ID.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_hvoc_amazon_autolaunched_flow_variable.png)
3. To make multiple outbound calls, one for each phone number in the list, add a Loop element to the flow.
4. Add an SCV Outbound Call action to the flow. This action calls the provided phone number and returns the contactId as output.
    
    ![The SCV Outbound Call action makes the calls.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_hvoc_autolaunched_flow_scvOutboundCallAction.png)
5. Save the flow.
    
    ![The autolaunched flow makes the calls.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_hvoc_autolaunched_flow.png)

## Get the Phone Numbers and Start the Flow

Get the list of phone numbers to call, and then trigger the autolaunched flow that makes the outbound calls. Set up this process using whatever method you prefer. For example, you can set up this process using an Apex class, the Marketing Cloud Engagement API, or a third-party API.

To understand how to set up the process, see this Apex class. This class gathers the list of phone numbers, provides values for all expected flow input parameters, and then starts the flow to make the outbound calls.

```
Map<String, Object> params = new Map<String, Object>();
List<String> phoneNumberList = new List<String> {'<test_phone_number1>', '<test_phone_number2>', '<test_phone_number3>'};
params.put('customerPhoneList',phoneNumberList);
params.put('contactCenterID','04vxx0000004C92AAE');
params.put('contactFlowId','7f05b071-8991-4dd2-ae9c-c449bc360bce');
params.put('queueID','00Gxx000000s4dgEAA');
params.put('outboundPhoneNumber','+15555555555');
Flow.Interview.<FLOW_API_NAME> myFlow = new Flow.Interview.<FLOW_API_NAME>(params);
myFlow.start();
```

Make sure that the resource names of the input parameters in the SCV Outbound Call action in the flow match the names of the keys passed from this Apex class.