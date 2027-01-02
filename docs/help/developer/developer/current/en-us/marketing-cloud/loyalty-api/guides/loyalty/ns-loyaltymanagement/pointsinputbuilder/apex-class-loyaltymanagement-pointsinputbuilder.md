---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e4567ba9dd405ec9c9d29aa8f1a362fccccc13f9ea96b4c5fa9ef5bf7666f3f
title: PointsInputBuilder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/pointsinputbuilder/apex-class-loyaltymanagement-pointsinputbuilder.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-pointsinputbuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bf1fc31d93976dc04bfd4d24f71a56dacfa467247c72e9dbf5e9b1d30590cfd
products:
  - Loyalty Management
---

# PointsInputBuilder Class

Contains methods to build an instance of the `LoyaltyManagement.PointsInput` class.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[PointsInputBuilder Methods](#pointsinputbuilder-methods)**  


## PointsInputBuilder Methods

The following are methods for `PointsInputBuilder`.

-   **[build()](#build)**  


    Returns an instance of the `LoyaltyManagement.PointsInput` object.

-   **[setAdditionalNotes(additionalNotes)](#setadditionalnotesadditionalnotes)**  


    Represents extra information about the transactions performed by the loyalty program member.

-   **[setCorrelationId(correlationId)](#setcorrelationidcorrelationid)**  


    Represents the ID of any Salesforce entity.

-   **[setFlowId(flowId)](#setflowidflowid)**  


    Represents the ID of the flow associated with the credit or debit points action.

-   **[setJournalId(journalId)](#setjournalidjournalid)**  


    Represents the ID of the transaction journal. This is a required field.

-   **[setLoyaltyProgramMemberId(loyaltyProgramMemberId)](#setloyaltyprogrammemberidloyaltyprogrammemberid)**  


    Represents the ID of the loyalty program member to whom the points must be credited or debited. This is a required field.

-   **[setPoints(points)](#setpointspoints)**  


    Represents the points available with the loyalty program member. This is a required field.

-   **[setPointsExpirationDate(pointsExpirationDate)](#setpointsexpirationdatepointsexpirationdate)**  


    Represents the date on which fixed-model non-qualifying points credited by the action expire.

-   **[setProgramCurrencyName(programCurrencyName)](#setprogramcurrencynameprogramcurrencyname)**  


    Represents the name of the loyalty program currency.

-   **[setLoyaltyProgramCurrencySubtypeName(LoyaltyProgramCurrencySubtypeName)](#setloyaltyprogramcurrencysubtypenameloyaltyprogramcurrencysubtypename)**  


    This method sets specific `LoyaltyProgramCurrencySubtype` for the `LoyaltyProgramCurrency`.

-   **[setProgramName(programName)](#setprogramnameprogramname)**  


    Represents the name of the loyalty program.


### `build()`

Returns an instance of the `LoyaltyManagement.PointsInput` object.

#### Signature

`public LoyaltyManagement.PointsInput build()`



#### Return Value

Type: [LoyaltyManagement.PointsInput](https://developer.salesforce.com/docs/marketing/loyalty-api/pointsinput/apex-class-loyaltymanagement-pointsinput.md#pointsinput-class)

### `setAdditionalNotes(additionalNotes)`

Represents extra information about the transactions performed by the loyalty program member.

#### Signature

`public LoyaltyManagement.PointsInputBuilder setAdditionalNotes(String additionalNotes)`



#### Parameters

**_additionalNotes_**

Type: String

#### Return Value

Type: [LoyaltyManagement.PointsInputBuilder](#pointsinputbuilder-class)

### `setCorrelationId(correlationId)`

Represents the ID of any Salesforce entity.

#### Signature

`public LoyaltyManagement.PointsInputBuilder setCorrelationId(String correlationId)`



#### Parameters

**_correlationId_**

Type: String

#### Return Value

Type: [LoyaltyManagement.PointsInputBuilder](#pointsinputbuilder-class)

### `setFlowId(flowId)`

Represents the ID of the flow associated with the credit or debit points action.

#### Signature

`public LoyaltyManagement.PointsInputBuilder setFlowId(String flowId)`



#### Parameters

**_flowId_**

Type: String

#### Return Value

Type: [LoyaltyManagement.PointsInputBuilder](#pointsinputbuilder-class)

### `setJournalId(journalId)`

Represents the ID of the transaction journal. This is a required field.

#### Signature

`public LoyaltyManagement.PointsInputBuilder setJournalId(String journalId)`



#### Parameters

**_journalId_**

Type: String

#### Return Value

Type: [LoyaltyManagement.PointsInputBuilder](#pointsinputbuilder-class)

### `setLoyaltyProgramMemberId(loyaltyProgramMemberId)`

Represents the ID of the loyalty program member to whom the points must be credited or debited. This is a required field.

#### Signature

`public LoyaltyManagement.PointsInputBuilder setLoyaltyProgramMemberId(String loyaltyProgramMemberId)`



#### Parameters

**_loyaltyProgramMemberId_**

Type: String

#### Return Value

Type: [LoyaltyManagement.PointsInputBuilder](#pointsinputbuilder-class)

### `setPoints(points)`

Represents the points available with the loyalty program member. This is a required field.

#### Signature

`public LoyaltyManagement.PointsInputBuilder setPoints(Double points)`



#### Parameters

**_points_**

Type: Double

#### Return Value

Type: [LoyaltyManagement.PointsInputBuilder](#pointsinputbuilder-class)

### `setPointsExpirationDate(pointsExpirationDate)`

Represents the date on which fixed-model non-qualifying points credited by the action expire.

#### Signature

`public LoyaltyManagement.PointsInputBuilder setPointsExpirationDate(String pointsExpirationDate)`



#### Parameters

**_pointsExpirationDate_**

Type: String

The supported date format is YYYY-MM-DD. This input is available in API version 55.0 and later.

#### Return Value

Type: [LoyaltyManagement.PointsInputBuilder](#pointsinputbuilder-class)

### `setProgramCurrencyName(programCurrencyName)`

Represents the name of the loyalty program currency.

#### Signature

`public LoyaltyManagement.PointsInputBuilder setProgramCurrencyName(String programCurrencyName)`



#### Parameters

**_programCurrencyName_**

Type: String

#### Return Value

Type: [LoyaltyManagement.PointsInputBuilder](#pointsinputbuilder-class)

### `setLoyaltyProgramCurrencySubtypeName(LoyaltyProgramCurrencySubtypeName)`

This method sets specific `LoyaltyProgramCurrencySubtype` for the `LoyaltyProgramCurrency`.

#### Signature

`public LoyaltyManagement.PointsInputBuilder setLoyaltyProgramCurrencySubtypeName(String loyaltyProgramCurrencySubtypeName)`



#### Parameters

**_loyaltyProgramCurrencySubtypeName_**

Type: String

#### Return Value

Type: [LoyaltyManagement.PointsInputBuilder](#pointsinputbuilder-class)

### `setProgramName(programName)`

Represents the name of the loyalty program.

#### Signature

`public LoyaltyManagement.PointsInputBuilder setProgramName(String programName)`



#### Parameters

**_programName_**

Type: String

#### Return Value

Type: [LoyaltyManagement.PointsInputBuilder](#pointsinputbuilder-class)

