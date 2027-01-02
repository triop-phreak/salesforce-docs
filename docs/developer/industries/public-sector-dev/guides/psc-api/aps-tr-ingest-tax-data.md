---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8eb96f77c9123f6e02371c0edb06bb62ff00e809f4dd00713220cf64d4bb0627
title: Ingest Tax Data into Data 360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/aps-tr-ingest-tax-data.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/aps-tr-ingest-tax-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09131162350204987c95ef758486dd75ed88084f14fa07b395ad69cd7b374222
products:
  - Public Sector
---

# Ingest Tax Data into Data 360

Deploy the Tax and Revenue Management Data Kit for Salesforce CRM mappings, and use data streams to load tax agency data into the Taxpayer 360 Data Model DMOs.

Before you ingest tax data, complete these steps:

-   Turn on Tax and Revenue and select the target data space for your Salesforce org. See [Set Up Tax and Revenue](https://help.salesforce.com/s/articleView?id=ind.aps_tr_set_up_tax_and_revenue.htm&type=5) in Salesforce Help.
-   Review the DMO dependency tiers to understand the ingestion order. See [Tax and Revenue Management](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/aps-tr-data-model-reference.md).
-   Map every field marked Required for a portal view. A missing Required mapping makes that view return empty. See [Fields the Tax Portal Queries](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/aps-tr-portal-queried-fields.md).

**important:** Corrections and amendments must be loaded as new records with a foreign key back to the original, not as overwrites. Records that violate the topological ingestion order (tier by tier) land with dangling foreign keys and fail to resolve at query time.

Ingestion happens in three phases. First, deploy the Tax and Revenue Management Data Kit to map `Account` to `Account` and `Party` and `IdentityDocument` (or custom field on Account) to `PartyIdentification`. These mappings create the platform SSOT records that tax DMOs depend on, including the `PartyIdentification` records used by Identity Resolution. Second, ingest agency-side `Account`, `PartyIdentification`, `Individual`, and `ContactPointAddress` records that represent taxpayers in the tax agency system of record. Third, ingest the tax-specific DMOs from your agency by using a connector that fits your stack (S3, MuleSoft, or another supported connector).

## Configure Salesforce Object Mappings via CRM Connector

Deploy the Tax and Revenue Management Data Kit so Account and IdentityDocument map to platform SSOT DMOs before tax data ingestion begins.

The data kit deploys the default mappings for `Account` and `IdentityDocument`. `Account` maps to `Account` and `Party`. `IdentityDocument` maps to `PartyIdentification`. Those default mappings are sufficient for identity resolution. Manual CRM data streams are the alternate path.

1.  From Setup, in the Quick Find box, enter `Data Kits`, and then select **Data Kits**.

2.  Select **Tax and Revenue Management Data Kit**.

3.  Click **Data Kit Deploy**, enter the data space and org ID, and then click **Deploy**.


After the data kit or the manual streams finish the initial sync, ingest tax agency data.

## Deploy CRM Data Streams Manually

Create CRM data streams for Account and IdentityDocument as the alternate to the Tax and Revenue Management Data Kit.

Skip this task when you deploy the Tax and Revenue Management Data Kit. The data kit applies the default mappings.

1.  In the **Data 360** app, click **Data Streams**, and then click **New**.

2.  Select **Salesforce CRM** as the source, and then select your connected org.

3.  Select **All Objects**, and then find `Account`.

4.  Set the Category to `Profile` and the Primary Key to `Id`.

5.  Click **Next**, set the Data Space to your Tax and Revenue data space, review the fields, and then click **Deploy**.

6.  Repeat for `IdentityDocument`.

    Map the data lake object fields to the PartyIdentification DMO. Include IdentificationNumber and IdentificationType. Identity Resolution uses these fields to match taxpayer records.


## Ingest Agency Account and Party Identification Data

Create data streams to ingest tax agency identification data into Account, PartyIdentification, Individual, and ContactPointAddress. These agency-side records are distinct from the CRM-synced records created in the previous task.

When you later ingest `TaxAccountDmo`, set `AccountId` to the agency-side `AccountId` from this step and not the CRM-synced `AccountId`.

1.  In the Data 360 app, click **Data Streams**, and then click **New**.

2.  Select your connector (for example, Amazon S3 or MuleSoft).

3.  Configure the connection to your agency's data source.

4.  Map source fields to `Account`, and then deploy the stream with Object Type set to **Other** and the Data Space set to your Tax and Revenue data space.

5.  Repeat for **PartyIdentification**, **Individual**, and **ContactPointAddress**.

6.  Confirm that each stream populates `DataSourceId`, `DataSourceObjectId`, and `InternalOrganizationId` on every record.


## Ingest Tax Agency Data into Tax DMOs

Use a Data 360 connector to load tax agency data into the Tax and Revenue DMOs in the correct topological order.

Before ingesting tax DMOs, complete the CRM mappings for `Account` and `IdentityDocument`, and complete agency-side `Account`, `PartyIdentification`, `Individual`, and `ContactPointAddress` ingestion.

The steps apply to any connector. The key requirement is ingesting DMOs tier by tier, parents before children. For available connector options, see [Data 360 Connectors and Integrations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-thirdparty-connectors.html).

1.  In the Data 360 app, click **Data Streams**, and then click **New**.

2.  Select your connector (for example, Amazon S3 or MuleSoft).

3.  Configure the connection to your agency's data source.

4.  Map source fields to the target DMO fields.

    See [Fields the Tax Portal Queries](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/aps-tr-portal-queried-fields.md) for the fields the self-service Taxpayer Portal reads. Map every Required field. A missing Optional field omits that column and the rest of the view still returns.

5.  Set Object Type to **Other**.

6.  Set the Data Space to your Tax and Revenue data space.

7.  Click **Deploy**.

8.  Repeat for each DMO, following the tier order in DMO Dependency Tiers. Load DMOs in this sequence:


    1.  Tier 0: TaxTypeDmo (CRM-synced `Individual`, `Account`, and `PartyIdentification`, plus agency-side `Account`, `PartyIdentification`, `Individual`, and `ContactPointAddress` from the previous tasks, must already exist. Confirm `PaymentInstrument` and `DigitalContent` load paths with your SME.)

    2.  Tier 1: `TaxTypePeriodDmo`

    3.  Tier 2: `TaxAccountDmo`—`AccountId` must point to the agency-side `AccountId`

    4.  Tier 3: `TaxFilingDmo`—load original filings before amendments

    5.  Tier 4: `TaxFilingTaxAccountDmo`, `TaxFilingParticipantDmo`, `TaxDocumentDmo` (originals before corrected docs), `TaxPaymentDmo`, `TaxRefundDmo` (original refunds before reissued refunds), `TaxFilingPaymentInstrumentDmo`, `TaxFilingContactPointDmo`

    6.  Tier 5: `TaxFilingLineItemDmo` (parent line items first), `TaxFilingAssessmentDmo` (in assessment-cycle order), `TaxDocumentItemDmo`, `TaxFilingDocumentDmo`

    7.  Tier 6: `TaxFilingAssessmentLineItemDmo`, `TaxFilingLineItemDocumentDmo`, `TaxFilingAssessmentDocumentDmo`

    8.  Tier 7: `TaxFilingAssessmentLineItmDocDmo`

9.  Confirm that each stream populates `DataSourceId`, `DataSourceObjectId`, and `InternalOrganizationId` on every record.

    These three system fields are required on every DMO record. Records that omit them fail validation.


After ingesting both core and tax data, configure identity resolution to link the agency-ingested party records with the CRM-synced records. See [Identity Resolution for Tax and Revenue](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/aps-tr-identity-resolution.md).

