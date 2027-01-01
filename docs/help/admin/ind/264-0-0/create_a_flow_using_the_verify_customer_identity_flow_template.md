---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75c30734e4a354283838359cb3dbf4c641b966f3da7d74eb0630b1e80891865d
title: Create a Flow Using the Verify Customer Identity V2 Flow Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_a_flow_using_the_verify_customer_identity_flow_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_a_flow_using_the_verify_customer_identity_flow_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf837c2b08c1766e489ebf62f74488d218c9477f426efd7924dfe22b2dbf1b62
description: Create a custom identity verification process configuration using the Verify Customer Identity V2 flow template. Specify the names of the relevant Identity Verification Process Definition and Identity Verification Process Detail records as the values of the IdVerfProcessDefinition and the IdVerfProcessDetail constants.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Flow Using the Verify Customer Identity V2 Flow Template

Create a custom identity verification process configuration using the Verify Customer Identity V2 flow template. Specify the names of the relevant Identity Verification Process Definition and Identity Verification Process Detail records as the values of the `IdVerfProcessDefinition` and the `IdVerfProcessDetail` constants.

To verify a caller who is pre-identified, set the value of the `IdVerfProcessDetail` constant. IdVerfProcessDetail refers to the relevant Identity Verification Process Detail record name. Set this value to indicate to the flow the process detail record to be used to verify a pre-identified caller. You must set the `IdVerfProcessDetail` value even if there’s only one process detail record for a process definition record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)

Note Create two separate flows, one for primary verification and the other for both primary and secondary verifications.

When using the Verify Customer Identity V2 flow template to create a flow for identity verification, use Salesforce Open CTI to integrate third-party computer-telephony integration (CTI) systems with Salesforce. When your user accepts a call from the customer, the user creates an Engagement Interaction record to store details of the interaction. If the call is from a registered number, the `InitiatingAttendee` field in the record is auto-populated with the name associated with the number.

1. In the Identity Verification admin setup assistant, click **Create Flow**.
2. Click **New Flow**.
3. In the New Flow window, on the All + Templates tab, select **Verify Customer Identity V2** and click **Create**.
4. Click **Save**.
5. Enter the flow label and API name, and save the flow.
6. In Resources, edit `IdVerfProcessDefinition` and enter the relevant Identity Verification Process Definition record name as the value.
    
    ![ID verification process definition constant being edited in flow builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/identity_verification/ise_id_verf_idverfprocdef.png)
7. In Resources, edit `IdVerfProcessDetail` and enter the relevant Identity Verification Process Detail record name as the value.
    
    ![ID verification process detail constant being edited in flow builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/identity_verification/ise_id_verf_idverfprocdtl.png)
8. Click **Done**.
9. Save and activate the flow.