---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bd7ff8fffb8ca465fdf39c99b3dc19888bdb46ff93a841863faa1465fdba8c0
title: Delivery Verification Engagement Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-deliveryverificationengmtsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deliveryverificationengmtsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 434d56ccfd248b0c22d351ebaf9d18ad18f6d8139f9b8f8fddf619537c0d5a55
products:
  - Data 360
---
# Delivery Verification Engagement Summary DMO

## Object Properties

**Object API Name:** `ssot__DeliveryVerificationEngmtSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AdExchangeId](#adexchangeid)
- [AdId](#adid)
- [AdKeywordId](#adkeywordid)
- [AdStrategyId](#adstrategyid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeliveryVerifnEngmtSummaryDateTime](#deliveryverifnengmtsummarydatetime)
- [DeviceTypeConfigurationId](#devicetypeconfigurationid)
- [EligibleImpressionsCount](#eligibleimpressionscount)
- [Id](#id)
- [IndustryStd1CustmMetricMeasurablImprCnt](#industrystd1custmmetricmeasurablimprcnt)
- [IndustryStd1CustmMetricViewablImprCount](#industrystd1custmmetricviewablimprcount)
- [IndustryStd1EligibleImpressionsCount](#industrystd1eligibleimpressionscount)
- [IndustryStd1ImprAudiblVisiblAtComplnCnt](#industrystd1impraudiblvisiblatcomplncnt)
- [IndustryStd1ImprDistributionViewablCount](#industrystd1imprdistributionviewablcount)
- [IndustryStd1ImprDistriNotMeasurableCount](#industrystd1imprdistrinotmeasurablecount)
- [IndustryStd1ImprDistriNotViewableCount](#industrystd1imprdistrinotviewablecount)
- [IndustryStd1ImprVisiblFor10SecondsCount](#industrystd1imprvisiblfor10secondscount)
- [IndustryStd1MeasurableImpressionsCount](#industrystd1measurableimpressionscount)
- [IndustryStd1NotMeasurablImpressionsCount](#industrystd1notmeasurablimpressionscount)
- [IndustryStd1NotViewableImpressionsCount](#industrystd1notviewableimpressionscount)
- [IndustryStd1UOMId](#industrystd1uomid)
- [IndustryStd1ViewableImpressionsCount](#industrystd1viewableimpressionscount)
- [IndustryStd2MeasurableImprCount](#industrystd2measurableimprcount)
- [IndustryStd2TrvMeasurableImprCount](#industrystd2trvmeasurableimprcount)
- [IndustryStd2TrvViewableImprCount](#industrystd2trvviewableimprcount)
- [IndustryStd2UOMId](#industrystd2uomid)
- [IndustryStd2ViewableImpressionsCount](#industrystd2viewableimpressionscount)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MarketingChannelTargetedSegmentId](#marketingchanneltargetedsegmentid)
- [MediaBuyId](#mediabuyid)
- [VerificationBlockedImpressionsCount](#verificationblockedimpressionscount)
- [VerificationClassifiedImpressionsCount](#verificationclassifiedimpressionscount)
- [VerificationPublisherProblemsCount](#verificationpublisherproblemscount)
- [VerificationReportingProblemsCount](#verificationreportingproblemscount)
- [VerificationServingProblemsCount](#verificationservingproblemscount)
- [VerificationVerifiableImpressionsCount](#verificationverifiableimpressionscount)
- [VerificationVideoMutedAtStartCount](#verificationvideomutedatstartcount)
- [VerificationVideoPlayerHDSizeImprCount](#verificationvideoplayerhdsizeimprcount)
- [VerificationVideoPlayrLargeSizeImprCount](#verificationvideoplayrlargesizeimprcount)
- [VerificationVideoPlayrSmallSizeImprCount](#verificationvideoplayrsmallsizeimprcount)
- [VerificationVideoProminenceScoreNumber](#verificationvideoprominencescorenumber)
- [VerifMeasurableImpressnsForAudioCount](#verifmeasurableimpressnsforaudiocount)
- [VerifMeasurablImprFrVideoPlyrLocnCount](#verifmeasurablimprfrvideoplyrlocncount)
- [VerifMeasurablImprFrVideoPlyrSizeCount](#verifmeasurablimprfrvideoplyrsizecount)
- [ViewableImpressionsCount](#viewableimpressionscount)

### AdExchangeId

- **Field API Name:** `ssot__AdExchangeId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. DeliveryVerificationEngagementSummaries is the relationship name and Ad Exchange is the referenced object. Maximum size is 15 characters.

### AdId

- **Field API Name:** `ssot__AdId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. DeliveryVerificationEngagementSummaries is the relationship name and Ad is the referenced object. Maximum size is 15 characters.

### AdKeywordId

- **Field API Name:** `ssot__AdKeywordId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. DeliveryVerificationEngagementSummaries is the relationship name and Ad Keyword is the referenced object. Maximum size is 15 characters.

### AdStrategyId

- **Field API Name:** `ssot__AdStrategyId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. DeliveryVerificationEngagementSummaries is the relationship name and Ad Strategy is the referenced object. Maximum size is 15 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeliveryVerifnEngmtSummaryDateTime

- **Field API Name:** `ssot__DeliveryVerifnEngmtSummaryDateTime__c`
- **Data Type:** DATETIME
- **Description:** Delivery Verification Engagement Summary Date Time.

### DeviceTypeConfigurationId

- **Field API Name:** `ssot__DeviceTypeConfigurationId__c`
- **Data Type:** TEXT
- **Description:** Device Type Configuration Id.

### EligibleImpressionsCount

- **Field API Name:** `ssot__EligibleImpressionsCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of impressions that were eligible to be measured for viewability.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DeliveryVerificationEngmtSummary record. Maximum size is 15 characters.

### IndustryStd1CustmMetricMeasurablImprCnt

- **Field API Name:** `ssot__IndustryStd1CustmMetricMeasurablImprCnt__c`
- **Data Type:** DOUBLE
- **Description:** The number of impressions that were measurable using a custom ActiveView metric.

### IndustryStd1CustmMetricViewablImprCount

- **Field API Name:** `ssot__IndustryStd1CustmMetricViewablImprCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of impressions considered viewable using a custom ActiveView metric.

### IndustryStd1EligibleImpressionsCount

- **Field API Name:** `ssot__IndustryStd1EligibleImpressionsCount__c`
- **Data Type:** DOUBLE
- **Description:** Impressions eligible for measurement by ActiveView technology.

### IndustryStd1ImprAudiblVisiblAtComplnCnt

- **Field API Name:** `ssot__IndustryStd1ImprAudiblVisiblAtComplnCnt__c`
- **Data Type:** DOUBLE
- **Description:** Impressions where the video was audible and visible at the end of playback.

### IndustryStd1ImprDistributionViewablCount

- **Field API Name:** `ssot__IndustryStd1ImprDistributionViewablCount__c`
- **Data Type:** DOUBLE
- **Description:** The distribution of impressions that were both measurable and viewable.

### IndustryStd1ImprDistriNotMeasurableCount

- **Field API Name:** `ssot__IndustryStd1ImprDistriNotMeasurableCount__c`
- **Data Type:** DOUBLE
- **Description:** The distribution of impressions that were not measurable by ActiveView.

### IndustryStd1ImprDistriNotViewableCount

- **Field API Name:** `ssot__IndustryStd1ImprDistriNotViewableCount__c`
- **Data Type:** DOUBLE
- **Description:** The distribution of impressions that were measurable but not viewable.

### IndustryStd1ImprVisiblFor10SecondsCount

- **Field API Name:** `ssot__IndustryStd1ImprVisiblFor10SecondsCount__c`
- **Data Type:** DOUBLE
- **Description:** Impressions where the ad was visible for at least 10 seconds.

### IndustryStd1MeasurableImpressionsCount

- **Field API Name:** `ssot__IndustryStd1MeasurableImpressionsCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of impressions measurable by ActiveView.

### IndustryStd1NotMeasurablImpressionsCount

- **Field API Name:** `ssot__IndustryStd1NotMeasurablImpressionsCount__c`
- **Data Type:** DOUBLE
- **Description:** Impressions that could not be measured by ActiveView.

### IndustryStd1NotViewableImpressionsCount

- **Field API Name:** `ssot__IndustryStd1NotViewableImpressionsCount__c`
- **Data Type:** DOUBLE
- **Description:** Impressions that were measured but not viewable.

### IndustryStd1UOMId

- **Field API Name:** `ssot__IndustryStd1UOMId__c`
- **Data Type:** TEXT
- **Description:** Specified with appropriate Industry Name.

### IndustryStd1ViewableImpressionsCount

- **Field API Name:** `ssot__IndustryStd1ViewableImpressionsCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of impressions that were viewable according to ActiveView.

### IndustryStd2MeasurableImprCount

- **Field API Name:** `ssot__IndustryStd2MeasurableImprCount__c`
- **Data Type:** DOUBLE
- **Description:** Impressions that can be measured using Groupm's ActiveView criteria.

### IndustryStd2TrvMeasurableImprCount

- **Field API Name:** `ssot__IndustryStd2TrvMeasurableImprCount__c`
- **Data Type:** DOUBLE
- **Description:** Impressions measurable by Groupm's True Value (Trv) standards.

### IndustryStd2TrvViewableImprCount

- **Field API Name:** `ssot__IndustryStd2TrvViewableImprCount__c`
- **Data Type:** DOUBLE
- **Description:** Viewable impressions according to Groupm's True Value standards.

### IndustryStd2UOMId

- **Field API Name:** `ssot__IndustryStd2UOMId__c`
- **Data Type:** TEXT
- **Description:** Specified with appropriate Industry Name.

### IndustryStd2ViewableImpressionsCount

- **Field API Name:** `ssot__IndustryStd2ViewableImpressionsCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of Groupm viewable impressions measured by ActiveView.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MarketingChannelTargetedSegmentId

- **Field API Name:** `ssot__MarketingChannelTargetedSegmentId__c`
- **Data Type:** TEXT
- **Description:** Marketing Channel Targeted Segment.

### MediaBuyId

- **Field API Name:** `ssot__MediaBuyId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. DeliveryVerificationEngagementSummaries is the relationship name and Media Buy is the referenced object. Maximum size is 15 characters.

### VerificationBlockedImpressionsCount

- **Field API Name:** `ssot__VerificationBlockedImpressionsCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of impressions blocked due to verification issues.

### VerificationClassifiedImpressionsCount

- **Field API Name:** `ssot__VerificationClassifiedImpressionsCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of impressions classified according to verification standards.

### VerificationPublisherProblemsCount

- **Field API Name:** `ssot__VerificationPublisherProblemsCount__c`
- **Data Type:** DOUBLE
- **Description:** Issues or errors encountered from the publisher's side affecting verification.

### VerificationReportingProblemsCount

- **Field API Name:** `ssot__VerificationReportingProblemsCount__c`
- **Data Type:** DOUBLE
- **Description:** Reporting issues related to the verification of impressions.

### VerificationServingProblemsCount

- **Field API Name:** `ssot__VerificationServingProblemsCount__c`
- **Data Type:** DOUBLE
- **Description:** Problems encountered during ad serving that affected verification.

### VerificationVerifiableImpressionsCount

- **Field API Name:** `ssot__VerificationVerifiableImpressionsCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of impressions that can be verified for accuracy.

### VerificationVideoMutedAtStartCount

- **Field API Name:** `ssot__VerificationVideoMutedAtStartCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of times a video ad was muted at the beginning of playback.

### VerificationVideoPlayerHDSizeImprCount

- **Field API Name:** `ssot__VerificationVideoPlayerHDSizeImprCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of impressions where the video player was in HD size.

### VerificationVideoPlayrLargeSizeImprCount

- **Field API Name:** `ssot__VerificationVideoPlayrLargeSizeImprCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of impressions where the video player was in a large size.

### VerificationVideoPlayrSmallSizeImprCount

- **Field API Name:** `ssot__VerificationVideoPlayrSmallSizeImprCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of impressions where the video player was small in size.

### VerificationVideoProminenceScoreNumber

- **Field API Name:** `ssot__VerificationVideoProminenceScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** A score that reflects the prominence of the video ad, based on various factors like player size, location, and engagement.

### VerifMeasurableImpressnsForAudioCount

- **Field API Name:** `ssot__VerifMeasurableImpressnsForAudioCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of measurable impressions for audio content.

### VerifMeasurablImprFrVideoPlyrLocnCount

- **Field API Name:** `ssot__VerifMeasurablImprFrVideoPlyrLocnCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of measurable impressions based on the video player's location on the page.

### VerifMeasurablImprFrVideoPlyrSizeCount

- **Field API Name:** `ssot__VerifMeasurablImprFrVideoPlyrSizeCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of measurable impressions based on the video player's size.

### ViewableImpressionsCount

- **Field API Name:** `ssot__ViewableImpressionsCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of ad impressions that were actually viewable by the user.
