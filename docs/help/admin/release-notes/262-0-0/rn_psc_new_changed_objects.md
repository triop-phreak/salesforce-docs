---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43a4cd12133c7beca3569f8319b3ca5043315c0a9d8101f01cdcae2407fda231
title: New and Changed Objects in Agentforce Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_psc_new_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_psc_new_changed_objects.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 287bba98b2b339ab4361ed4ba2282ce1306ca6dbfa16a957281e0899d8f483fc
description: Do more with the new and changed Agentforce Public Sector, formerly Public Sector Solutions, objects.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Objects in Agentforce Public Sector

Do more with the new and changed Agentforce Public Sector, formerly Public Sector Solutions, objects.

## C360 for Public Sector

Query constituents by party category

Use the new PartyCategory field on the PartyProfile object.

## Unstructured Document Changes

Indicate if a document is subject to processing with AI on ingest

Use the new UnstructuredDocumentProcessing field on the DocumentChecklistItem object to extract data fields with AI.

## Outbound Payments

Store the payment instrument ID

Use the new PaymentInstrumentID field on the Claim object. This object is available to users with the Outbound Payment for Public Sector Access permission set license.

Store the payment instruction status for claims

Use the new PaymentInstructionStatus field on the Claim object. This object is available to users with the Outbound Payment for Public Sector Access permission set license.

Store the payment instruction status for payment requests

Use the new PaymentInstructionStatus field on the PaymentRequest object. This object is available to users with the Outbound Payment for Public Sector Access permission set license.

Store the payment method type for benefits

Use the new PaymentMethodType field on the Benefit object. This field is available to users with the Benefit Management permission set license.

Store the payment instruction status for benefit disbursements

Use the new PaymentInstructionStatus field on the BenefitDisbursement object. This field is available to users with the Benefit Management permission set license and the Outbound Payments for Public Sector permission set license.

Get information about payment instructions for a payment

Use the new PaymentInstruction object. This object is available to users with the Outbound Payments for Public Sector permission set license.

Get information about the external payee

Use the new ExternalPayeeIdentifier field on the PaymentInstrument object. This field is available to users with the Outbound Payments for Public Sector permission set license.

Store information about the location of disbursements

Use the new address fields on the PaymentInstrument object. These fields are available to users with the Outbound Payments for Public Sector permission set license.

Get the status of payment instruments

Use the new PaymentStatus field on the PaymentInstrument object. This field is available to users with the Outbound Payments for Public Sector permission set license.

Get information about the payment instruction history

Use the new PaymentInstructionHistory object. This object is available to users with the Outbound Payments for Public Sector permission set license.

Store the payment identifier

Use the new PaymentIdentifier field on the Payment object. This field is available to users with the Outbound Payments for Public Sector permission set license.

Store the outbound payment identifier

Use the new IsOutbound field on the Payment object. This field is available to users with the Outbound Payments for Public Sector permission set license.

Get information about the payment instruction payment related to an outbound payment

Use the new PaymentInstructionPayment object. This object is available to users with the Outbound Payments for Public Sector permission set license.

Get information about the payment instruction payment history related to an outbound payment

Use the new PaymentInstructionPaymentHistory object. This object is available to users with the Outbound Payments for Public Sector permission set license.

Get information about the expected payment date related to a payment instruction

Use the new ExpectedPaymentDate field on the PaymentInstruction object. This field is available to users with the Outbound Payments for Public Sector permission set license.

Get information about the processed amount related to an outbound payment

Use the new ProcessedAmount field on the PaymentInstruction object. This field is available to users with the Outbound Payments for Public Sector permission set license.

**Get information about the payment status of an outbound payment**

Use the new PaymentStatus field on the PaymentInstruction object. This field is available to users with the Outbound Payments for Public Sector permission set license.

#### See Also

- [_Salesforce Developer Guide_: Public Sector Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/api_psc_overview.htm)