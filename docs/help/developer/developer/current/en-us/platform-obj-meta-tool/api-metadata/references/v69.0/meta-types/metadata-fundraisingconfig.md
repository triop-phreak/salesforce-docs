---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bb778bfd347f39e0687ba01a7c605174ca9cc74739ac71e3824db3d24b8d1b1
title: FundraisingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-fundraisingconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-fundraisingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7ba10128226e01a115eeec179d4d030f2617ab13dd9ecefa0fff8ecd3dc06f4
products:
  - Salesforce Platform
---

# FundraisingConfig

Represents a collection of settings to configure the fundraising product.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

FundraisingConfig components have the suffix `.fundraisingConfig` and are stored in the `fundraisingConfigs` folder.

## Version

Introduced in API version 58.0.

## Special Access Rules

Your org must have Fundraising Access license as a part of the Nonprofit Cloud to access this object.

## Fields

### donorExternalIdField

- **Type:** string
- **Required:** No

### donorMatchingMethod

- **Type:** DonorMatchingMethod (enumeration of type string)
- **Required:** No
- **Description:** Reserved for future use.

### failedTransactionCount

- **Type:** int
- **Required:** No
- **Description:** The count of consecutive failed past transactions before the gift commitment status is changed to Failing. If set to 0, the status is never auto-changed to Failing.

### householdSoftCreditRole

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

### hshdSoftCreditExclFormula

- **Type:** string
- **Required:** No

### installmentExtDayCount

- **Type:** int
- **Required:** No
- **Description:** The duration in the number of days before or after an unpaid transaction in a gift commitment is marked as another installment in the gift commitment schedule. The unpaid transaction within the grace period is considered a gift transaction.

### isHshldSoftCrAutoCrea

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for future use.

### isNextGenCmtPrcsParallel

- **Type:** boolean
- **Required:** No

### lapsedUnpaidTrxnCount

- **Type:** int
- **Required:** No
- **Description:** The count of consecutive unpaid past transactions before the gift commitment status is changed to Lapsed. If set to 0, the status is never auto-changed to Lapsed.

### masterLabel

- **Type:** string
- **Required:** No
- **Description:** A user-friendly name for FundraisingConfig, which is defined when the FundraisingConfig is created.

### nextGenCmtPrcsBatchSize

- **Type:** int
- **Required:** No

### nextGenCmtPrcsMaxThreads

- **Type:** int
- **Required:** No

### outreachSourceCodeGenFmla

- **Type:** string
- **Required:** No

### shouldClosePaidRcrCmt

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to automatically close a recurring gift commitment when it has no ongoing or future schedule and no unpaid transaction (`true`) or not (`false`).

### shouldCreateRcrSchdTrxn

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the next transaction in a recurring schedule is automatically created (`true`) or not (`false`).

### utmCampaignSrcObj

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Name of the sObject of the campaign for which the donation was received.

### utmCampaignSrcObjField

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Name of the field on the sObject in `utmCampaignSrcObj` of the campaign for which the donation was received.

### utmMediumSrcObj

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Name of the sObject that stores data about the message channel from which the donation originated.

### utmMediumSrcObjField

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Name of the field on the sObject in `utmMediumSrcObj` that stores data about the message channel from which the donation originated.

### utmSourceSrcObj

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Name of the sObject that stores data about the source of a donation.

### utmSourceSrcObjField

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Name of the field on the sObject in `utmSourceSrcObj` that stores data about the source of a donation.

## Declarative Metadata Sample Definition

The following is an example of a FundraisingConfig component.

```
<?xml version="1.0" encoding="UTF-8"?>
<FundraisingConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <lapsedUnpaidTrxnCount>5</lapsedUnpaidTrxnCount>
    <householdSoftCreditRole>Admin</householdSoftCreditRole>
    <isHshldSoftCrAutoCrea>true</isHshldSoftCrAutoCrea>
    <installmentExtDayCount>7</installmentExtDayCount>
    <donorMatchingMethod>No_Matching</donorMatchingMethod>
    <donorExternalIdField>TestExtId__c</donorExternalIdField>
    <failedTransactionCount>12</failedTransactionCount>
    <outreachSourceCodeGenFmla>OutreachSourceCodeGenFmla</outreachSourceCodeGenFmla>
    <shouldCreateRcrSchdTrxn>true</shouldCreateRcrSchdTrxn>
    <shouldClosePaidRcrCmt>false</shouldClosePaidRcrCmt>
    <masterLabel>MasterLabel</masterLabel>
    <utmMediumSrcObj>UTM Medium Src Obj</utmMediumSrcObj>
    <utmMediumSrcObjField>UTM Medium Src Obj Field</utmMediumSrcObjField>
    <utmSourceSrcObj>UTM Source Src Obj</utmSourceSrcObj>
    <utmSourceSrcObjField>UTM Source Src Obj Field</utmSourceSrcObjField>
    <utmCampaignSrcObj>UTM Campaign Src Obj</utmCampaignSrcObj>
    <utmCampaignSrcObjField>UTM Campaign Src Obj Field</utmCampaignSrcObjField>
</FundraisingConfig>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>FundraisingConfig</name>
    </types>
    <version>64.0</version>
</Package>
```

