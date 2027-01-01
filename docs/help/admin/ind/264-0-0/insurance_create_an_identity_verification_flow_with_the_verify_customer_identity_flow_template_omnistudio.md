---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad2a9428c6c23a76ce822b62ea8424ba930282cb6c49f433edb70542ced5b985
title: Create an Identity Verification Flow with the Verify Customer Identity Flow Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_an_identity_verification_flow_with_the_verify_customer_identity_flow_template_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_an_identity_verification_flow_with_the_verify_customer_identity_flow_template_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9207985911c72dfb62284a1ff8d11817e4cc49168c7216a9f4d9bc21a2b05b55
description: Depending on the kind of identity verification your organization requires, create a flow using either the Verify Caller Identity or the Verify Customer Identity flow template.
products:
  - Insurance
release: "264"
---
# Create an Identity Verification Flow with the Verify Customer Identity Flow Template

Depending on the kind of identity verification your organization requires, create a flow using either the Verify Caller Identity or the Verify Customer Identity flow template.

Create a custom identity verification process configuration using the Verify Customer Identity flow template. Specify the names of the relevant Identity Verification Process Definition and Identity Verification Process Detail records as the values of the `IdVerfProcessDefinition` and the `IdVerfProcessDetail` constants.

To verify a caller who is pre-identified, set the value of the `IdVerfProcessDetail` constant. As the name suggests, `IdVerfProcessDetail` refers to the relevant Identity Verification Process Detail record name. Set this value to indicate to the flow the process detail record to be used to verify a pre-identified caller. You must set the `IdVerfProcessDetail` value even if there’s only one process detail record for a process definition record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Create two separate flows, one for primary verification and the other for both primary and secondary verifications.

When using the Verify Customer Identity flow template to create a flow for identity verification, use the [Salesforce Open CTI](https://help.salesforce.com/s/articleview?id=service.cti_channel.htm&type=5) to integrate third-party computer-telephony integration (CTI) systems with Salesforce. When your users accept a call from the customer, Salesforce creates an Engagement Interaction record to store details of the interaction. If the call’s from a registered number, the `InitiatingAttendee` field in the record is auto-populated with the name associated with the number.

1. In the Identity Verification admin setup assistant, click **Create Flow**.
2. Click **New Flow**.
3. In the New Flow window, on the All + Templates tab, select **Verify Customer Identity** and click **Create**.
4. Click **Save**.
5. Enter the flow label and API name, and save the flow.
6. In Resources, edit `IdVerfProcessDefinition` and enter the relevant Identity Verification Process Definition record name as the value.
7. In Resources, edit `IdVerfProcessDetail` and enter the relevant Identity Verification Process Detail record name as the value.
8. Click **Done**.
9. Save and activate the flow.