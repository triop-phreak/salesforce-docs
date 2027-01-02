---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4e0b7eea5800b5be2b7b96db01b9c262cb7d137173e3f0563b375589c265448
title: ConnectApi.CorporateMemberInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/input-classes/apex-connectapi-input-corporate-member-enrollment.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-input-corporate-member-enrollment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a35159a0eeb1038cd436fa4a37d9d9bed7ddacec997e8ae84e719cf179e57368
products:
  - Loyalty Management
---

# ConnectApi.CorporateMemberInput

Input representation of the corporate member create request.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalMember​FieldValues`|Map\<String, String>|The custom attributes of the member in the loyalty program member record. `Keys` or `Values`.|Optional|55.0|
|`associatedAccount​Details`|[`ConnectApi.LoyaltyAccountInputRepresentation`](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-input-loyalty-account.md)|The account details of the member.|Required|55.0|
|`canReceivePartner​Promotions`|Boolean|Indicates whether the member can receive partner promotions for the program (`true`) or not (`false`).|Optional|55.0|
|`canReceivePromotions`|Boolean|Indicates whether the member can receive promotions for the program (`true`) or not (`false`).|Optional|55.0|
|`createTransaction​Journals`|Boolean|Indicates whether to create the transaction journal records (`true`) or not (`false`). The transaction journals records are created to Credit points to the member for enrolling in the loyalty program or Credit points to the member who has referred the corporate member.|Optional|55.0|
|`enrollmentChannel`|`ConnectApi.​EnrollmentChannelResource`|The channel used by members to enroll into the loyalty program.|Optional|55.0|
|`enrollmentDate`|Datetime|The date on which a member is enrolled. The format is: `YYYY-MM-DDTHH:MM:SS`.|Required|55.0|
|`memberStatus`|String|The status of the member. Possible values are `Active`, `Inactive`, or `Custom value`.|Required|55.0|
|`membershipEndDate`|Datetime|The date on which the loyalty program member’s membership ends.|Optional|55.0|
|`membershipNumber`|String|The unique membership number of the loyalty program member.|Required|55.0|
|`referredBy`|String|The membership number of the loyalty program member who has referred the member.|Optional|55.0|
|`transactionJournal​StatementFrequency`|`ConnectApi.​StatementFrequencyResource`|The frequency at which transaction journal statement must be delivered to the member.|Optional|55.0|
|`transactionJournal​StatementMethod`|`ConnectApi.​StatementMethodResource`|The method used to deliver transaction journal statements to the member.|Optional|55.0|

Possible values are:

-   `CallCenter`
-   `Email`
-   `Franchise`
-   `Mobile`
-   `Partner`
-   `Pos`
-   `Print`
-   `Social`
-   `Store`
-   `Web`

Possible values are:

-   `Monthly`
-   `Quaterly`

Possible values are:

-   `Email`
-   `Mail`

