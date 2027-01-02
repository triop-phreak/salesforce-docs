---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85b61fd05aaebb64addc5b490d8218adf1cc13437ca8c8d673cd612805f60495
title: IndustriesLoyaltySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/industriesloyaltysettings-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/industriesloyaltysettings-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b5e8f2fdbb75a3ac3e4ef11df24ddf54523d8e8494892f5d66a0819bf30bea1
products:
  - Loyalty Management
---

# IndustriesLoyaltySettings

Represents the settings to enable capabilities of Loyalty Management.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

[Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) `fullName`

In the package manifest, all organization settings metadata types are accessed using the Settings name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

IndustriesLoyaltySettings values are stored in a single file named `IndustriesLoyalty.settings` in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

IndustriesLoyaltySettings components are available in API version 53.0 and later.

## Fields

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`enableAutomaticMemberTierAssessmentSelection`|boolean|Indicates whether the capability that automatically selects members as eligible for tier assessment when members’ qualifying points balance changes is enabled (`true`) or disabled (`false`) for your org. The default value is `false`. This field is available in API version 58.0 or later.|
|`enableAutomaticVoucherCodeGeneration`|boolean|Indicates whether the capability to automatically generate voucher codes is enabled (`true`) or not (`false`). This field is available in API version 57.0 and later.|
|`enableConfigureClubs`|boolean|Indicates whether the capability to create and manage clubs is enabled (`true`) or not (`false`). The default value is `false`. This field is available in API version 64.0 or later.|
|`enableFixedTypeNQPAggregation`|boolean|Indicates whether the capability to aggregate and expire fixed type non-qualifying points in batches is enabled (`true`) or disabled (`false`) for your org. The default value is `true`. This field is available in API version 54.0 or later.|
|`enableLoyaltyApiAccessForExternalSiteUsers`|boolean|Indicates whether the capability that allows customers to join and leave loyalty programs and allows members to join and opt out of promotions from Experience Cloud sites is enabled (`true`) or disabled (`false`) for your org. The default value is `false`. This field is available in API version 58.0 or later.|
|`enableLoyaltyActivityNQPTrace`|boolean|Indicates whether the capability to asynchronously create traces that map credit transactions to redemption transactions for non-qualifying points (NQP) using the activity-based expiration model is enabled (`true`) or disabled (`false`) for your org. The default value is `false`. This field is available in API version 62.0 or later.|
|`enableLoyaltyGenerativeAi`|boolean|Indicates whether the Einstein AI capabilities of Loyalty Management are enabled (`true`) or not (`false`). The default value is `false`. This field is available in API version 62.0 or later.|
|`enableLoyaltyRedeemedPointsExpirationInfoPref`|boolean|Indicates whether the capability that automatically calculates and adds the expiration date of points credited back to members for canceled redemptions is enabled (`true`) or disabled (`false`) for your org. The default value is `true`. This field is available in API version 55.0 or later.|
|`enableLoyaltyRulesVerifyCdpMemberSegment`|boolean|The default value is `false`. This field is available in API version 55.0 or later.|
|`enableLoyaltyServiceExcellence`|boolean|Indicates whether Service Console for Loyalty Management is enabled (`true`) or disabled (`false`) for your org. The default value is `false`. This field is available in API version 57.0 or later.|
|`enableNegativePointBalance`|boolean|Indicates whether the capability that lets loyalty program members to hold negative point balances for non-qualifying currencies is enabled (`true`) or disabled (`false`) for your org. The default value is `false`. This field is available in API version 61.0 or later.|
|`enableNonQualifyingPointsConsolidation`|boolean|Indicates whether the capability to aggregate and expire fixed type non-qualifying points in real time is enabled (`true`) or disabled (`false`) for your org. The default value is `true`. This field is available in API version 58.0 or later.|
|`enablePointsLifecycleTracking`|boolean|Indicates whether the capability that allows the company to trace how members redeem their accrued fixed-model non-qualifying points is enabled (`true`) or disabled (`false`) for your org. The default value is `false`. This field is available in API version 62.0 or later.|
|`enableProcessTraceableTrxnAsync`|boolean|Indicates whether the capability to process traceable transactions asynchronously is enabled (`true`) or disabled (`false`) for your org. The default value is `false`. This field is available in API version 67.0 or later.|
|`enablePromSetupProcRuleStatusInheritDplymt`|boolean|Indicates whether the capability, which allows Promotion Setup processes and rules to be deployed to target orgs in the same status as the source orgs when using the LoyaltyProgramSetup metadata type, is enabled (`true`) or disabled (`false`). The default value is `false`. This field is available in API version 62.0 or later.|
|`enableQPRealTimePointBalance`|boolean|Indicates whether the real time qualifying points balance update capability is enabled (`true`) or disabled (`false`) for your org. The default value is `true`. This field is available in API version 55.0 or later.|
|`enableNQPRealTimePointBalance`|boolean|Indicates whether the capability to update the non-qualifying point balance of members in real time is enabled (`true`) or disabled (`false`) for your org. The default value is `true`.|
|`enableSegmentQueryApiMultipleDataSpace`|boolean|Indicates whether the capability that allows Query API to verify the Data Cloud segments that customers are part of across multiple data spaces is enabled (`true`) or not (`false`). The default value is `false`. This field is available in API version 64.0 or later.|
|`enableSegmentQueryByDataGraph`|boolean|Indicates whether the capability, which uses Data Cloud data graphs to query for Data Cloud segments that customers are part of, is enabled (`true`) or disabled (`false`). The default value is `false`. This field is available in API version 62.0 or later.|
|`enableTransferPointsToMemberGroupsRealtime`|boolean|Indicates whether the capability that automates real-time transfer of a member's non-qualifying points to associated group is enabled (`true`) or not (`false`). The default value is `false`. This field is available in API version 64.0 or later.|
|`enableUsePromPtyUsageForEngmtTrail`|boolean|Indicates whether the capability that uses Promotion Party Usage records to store attributes for Engagement Trail promotions is enabled (`true`) or not (`false`). The default value is `true`. This field is available in API version 64.0 or later.|

Indicates whether the capability that allows:

-   Loyalty program process rules to process transaction journals only when the loyalty program member is part of a Data Cloud segment associated with the rule's promotion is enabled (`true`) or disabled (`false`) for your org.
-   The Promotion Eligibility component on Loyalty Program Member record page to categorize promotions based on whether the member belongs to the promotion’s campaign or Data Cloud segment is enabled (`true`) or disabled (`false`) for your org.

## Declarative Metadata Sample Definition

The following is an example of a IndustriesLoyaltySettings component.


```xml

<?xml version="1.0" encoding="UTF-8"?>
<IndustriesLoyaltySettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableNQPRealTimePointBalance>true</enableNQPRealTimePointBalance>
    <enableFixedTypeNQPAggregation>true</enableFixedTypeNQPAggregation>
    <enableQPRealTimePointBalance>true</enableQPRealTimePointBalance>
    <enableLoyaltyRulesVerifyCdpMemberSegment>false</enableLoyaltyRulesVerifyCdpMemberSegment>
    <enableLoyaltyRedeemedPointsExpirationInfoPref>true</enableLoyaltyRedeemedPointsExpirationInfoPref>
    <enableLoyaltyServiceExcellence>true</enableLoyaltyServiceExcellence>
    <enableAutomaticVoucherCodeGeneration>true</enableAutomaticVoucherCodeGeneration>
    <enableLoyaltyApiAccessForExternalSiteUsers>false</enableLoyaltyApiAccessForExternalSiteUsers>
    <enableAutomaticMemberTierAssessmentSelection>false</enableAutomaticMemberTierAssessmentSelection>
    <enableNonQualifyingPointsConsolidation>false</enableNonQualifyingPointsConsolidation>
    <enablePointsLifecycleTracking>false</enablePointsLifecycleTracking>
    <enableProcessTraceableTrxnAsync>false</enableProcessTraceableTrxnAsync>
    <enableNegativePointBalance>false</enableNegativePointBalance>
    <enableSegmentQueryByDataGraph>false</enableSegmentQueryByDataGraph>
    <enablePromSetupProcRuleStatusInheritDplymt>false</enablePromSetupProcRuleStatusInheritDplymt>
    <enableLoyaltyGenerativeAi>false</enableLoyaltyGenerativeAi>
    <enableTransferPointsToMemberGroupsRealtime>false</enableTransferPointsToMemberGroupsRealtime>
    <enableUsePromPtyUsageForEngmtTrail>false</enableUsePromPtyUsageForEngmtTrail>
    <enableSegmentQueryApiMultipleDataSpace>true</enableSegmentQueryApiMultipleDataSpace>
    <enableConfigureClubs>true</enableConfigureClubs>
</IndustriesLoyaltySettings>

```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <types>
    <members>IndustriesLoyalty</members>
    <name>Settings</name>
  </types>
  <version>53.0</version>
</Package>

```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

