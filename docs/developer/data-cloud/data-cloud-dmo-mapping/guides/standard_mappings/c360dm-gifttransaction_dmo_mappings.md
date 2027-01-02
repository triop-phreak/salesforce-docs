---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56d4d2a05b9a2dcb79008b956d0c0e8d485226dedb39f1c2e7119eaed96253e1
title: GiftTransaction DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-gifttransaction_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-gifttransaction_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bb73044c766629388572a51739062db42e925617b1845ad82882183ca8874f0
products:
  - Data 360
---
# GiftTransaction DLO Mappings

The GiftTransaction object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for GiftTransaction](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/GiftTransaction_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the GiftTransaction DMO Object
The GiftTransaction DLO is mapped to the [GiftTransaction DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-gifttransactiondmo-dmo.md).


![Mapping diagram for GiftTransaction DLO to GiftTransaction DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/GiftTransaction_to_GiftTransactionDmo_def_v3.svg '{"class": "image-lg"}')
* The GiftTransaction DLO field **AcknowledgementDate** maps to the GiftTransaction DMO Object **AcknowledgementDate** field.
* The GiftTransaction DLO field **AcknowledgementDateTransformed** maps to the GiftTransaction DMO Object **AcknowledgementDt** field.
* The GiftTransaction DLO field **AcknowledgementStatus** maps to the GiftTransaction DMO Object **AcknowledgementStatus** field.
* The GiftTransaction DLO field **AdvancementType** maps to the GiftTransaction DMO Object **AdvancementType** field.
* The GiftTransaction DLO field **CampaignId** maps to the GiftTransaction DMO Object **CampaignId** field.
* The GiftTransaction DLO field **CheckDate** maps to the GiftTransaction DMO Object **CheckDate** field.
* The GiftTransaction DLO field **CheckDateTransformed** maps to the GiftTransaction DMO Object **CheckDt** field.
* The GiftTransaction DLO field **ContactId** maps to the GiftTransaction DMO Object **ContactId** field.
* The GiftTransaction DLO field **CreatedDate** maps to the GiftTransaction DMO Object **CreatedDate** field.
* The GiftTransaction DLO field **CurrentAmount** maps to the GiftTransaction DMO Object **CurrentAmount** field.
* The GiftTransaction DLO field **DataSource** maps to the GiftTransaction DMO Object **DataSourceId** field.
* The GiftTransaction DLO field **DataSourceObject** maps to the GiftTransaction DMO Object **DataSourceObjectId** field.
* The GiftTransaction DLO field **Description** maps to the GiftTransaction DMO Object **Description** field.
* The GiftTransaction DLO field **DonorCoverAmount** maps to the GiftTransaction DMO Object **DonorCoverAmount** field.
* The GiftTransaction DLO field **DonorId** maps to the GiftTransaction DMO Object **DonorId** field.
* The GiftTransaction DLO field **GatewayReference** maps to the GiftTransaction DMO Object **GatewayReference** field.
* The GiftTransaction DLO field **GatewayTransactionFee** maps to the GiftTransaction DMO Object **GatewayTransactionFeeAmount** field.
* The GiftTransaction DLO field **GenerationalCohort** maps to the GiftTransaction DMO Object **GenerationalCohort** field.
* The GiftTransaction DLO field **GiftCommitmentId** maps to the GiftTransaction DMO Object **GiftCommitmentId** field.
* The GiftTransaction DLO field **GiftType** maps to the GiftTransaction DMO Object **GiftType** field.
* The GiftTransaction DLO field **GraduationAchievement** maps to the GiftTransaction DMO Object **GraduationAchievement** field.
* The GiftTransaction DLO field **GraduationCohort** maps to the GiftTransaction DMO Object **GraduationCohort** field.
* The GiftTransaction DLO field **Id** maps to the GiftTransaction DMO Object **Id** field.
* The GiftTransaction DLO field **IsFullyRefundedTransformed** maps to the GiftTransaction DMO Object **IsFullyRefunded** field.
* The GiftTransaction DLO field **IsPaidTransformed** maps to the GiftTransaction DMO Object **IsPaid** field.
* The GiftTransaction DLO field **IsPartiallyRefundedTransformed** maps to the GiftTransaction DMO Object **IsPartiallyRefunded** field.
* The GiftTransaction DLO field **IsWrittenOffTransformed** maps to the GiftTransaction DMO Object **IsWrittenOff** field.
* The GiftTransaction DLO field **LastGatewayErrorMessage** maps to the GiftTransaction DMO Object **LastGatewayErrorMessage** field.
* The GiftTransaction DLO field **LastGatewayProcessedDate** maps to the GiftTransaction DMO Object **LastGatewayProcessedDate** field.
* The GiftTransaction DLO field **LastGatewayResponseCode** maps to the GiftTransaction DMO Object **LastGatewayResponseCode** field.
* The GiftTransaction DLO field **Name** maps to the GiftTransaction DMO Object **NameInterfaceField** field.
* The GiftTransaction DLO field **NonTaxDeductibleAmount** maps to the GiftTransaction DMO Object **NonTaxDeductibleAmount** field.
* The GiftTransaction DLO field **OriginalAmount** maps to the GiftTransaction DMO Object **OriginalAmount** field.
* The GiftTransaction DLO field **OutreachSourceCodeId** maps to the GiftTransaction DMO Object **OutreachSourceCodeId** field.
* The GiftTransaction DLO field **PaymentIdentifier** maps to the GiftTransaction DMO Object **PaymentIdentifier** field.
* The GiftTransaction DLO field **PaymentInstrumentId** maps to the GiftTransaction DMO Object **PaymentInstrumentId** field.
* The GiftTransaction DLO field **PaymentMethod** maps to the GiftTransaction DMO Object **PaymentMethodId** field.
* The GiftTransaction DLO field **ProcessorReference** maps to the GiftTransaction DMO Object **ProcessorReference** field.
* The GiftTransaction DLO field **ProcessorTransactionFee** maps to the GiftTransaction DMO Object **ProcessorTransactionFeeAmount** field.
* The GiftTransaction DLO field **RefundedAmount** maps to the GiftTransaction DMO Object **RefundedAmount** field.
* The GiftTransaction DLO field **Status** maps to the GiftTransaction DMO Object **GiftTransactionStatus** field.
* The GiftTransaction DLO field **TaxDeductionAmount** maps to the GiftTransaction DMO Object **TaxDeductionAmount** field.
* The GiftTransaction DLO field **TaxReceiptStatus** maps to the GiftTransaction DMO Object **TaxReceiptStatus** field.
* The GiftTransaction DLO field **TotalTransactionFee** maps to the GiftTransaction DMO Object **TotalTransactionFeeAmount** field.
* The GiftTransaction DLO field **TransactionDate** maps to the GiftTransaction DMO Object **TransactionDate** field.
* The GiftTransaction DLO field **TransactionDateTransformed** maps to the GiftTransaction DMO Object **TransactionDt** field.
* The GiftTransaction DLO field **TransactionDueDateTransformed** maps to the GiftTransaction DMO Object **TransactionDueDt** field.
* The GiftTransaction DLO field **DonorGiftConceptId** maps to the GiftTransaction DMO Object **DonorGiftConceptId** field.
* The GiftTransaction DLO field **GiftAgreementId** maps to the GiftTransaction DMO Object **GiftAgreementId** field.
* The GiftTransaction DLO field **MatchingEmployerTransactionId** maps to the GiftTransaction DMO Object **MatchingEmployerTransactionId** field.
* The GiftTransaction DLO field **PartyPhilanthropicRsrchPrflId** maps to the GiftTransaction DMO Object **PartyPhilanthropicRsrchPrflId** field.
* The GiftTransaction DLO field **GiftCommitmentScheduleId** maps to the GiftTransaction DMO Object **GiftCommitmentScheduleId** field.
