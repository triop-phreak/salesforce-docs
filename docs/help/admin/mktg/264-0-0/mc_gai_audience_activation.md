---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a41ef8ff92fa4f6f4a9d05e053d5579a4ae055df91baaa8c708f4f0f7ad8a13
title: Google Analytics Audiences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_gai_audience_activation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_gai_audience_activation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f5d0e70a5bf7477cbdb974b199f7eb041d34ed0de616ec9e870cc032b7534bf
description: When you activate a Google Analytics audience in Marketing Cloud Engagement, a persistent user ID is created in both systems. With this user ID, you can collect data about customer behaviors and create Google Analytics audiences to use in Journey Builder.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Google Analytics Audiences

When you activate a Google Analytics audience in Marketing Cloud Engagement, a persistent user ID is created in both systems. With this user ID, you can collect data about customer behaviors and create Google Analytics audiences to use in Journey Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement Enterprise 2.0</td></tr></tbody></table>

When you synchronize an audience, Engagement creates a data extension that you can use as journey entry criteria. The data extension’s name is the audience name plus the property ID.

Because a data extension name supports only alphanumeric characters, the integration replaces prohibited characters in an audience name with dashes. For example, if you have an audience called “\[North America\] 5 Purchases > $50” with the property ID 123456789, the integration creates a data extension called “-North America- 5 Purchases - -50\_123456789”.

A data extension contains this information.

- SubscriberKey—The unique key of the subscriber.
- SubscriberId—The unique ID of the subscriber.
- AllowPersonalizedAds—Specifies whether users have consented to allow the publisher to share personal information with Google for personalized advertising purposes.

- **[Create a Google Analytics Audience](https://help.salesforce.com/s/articleView?id=mktg.mc_gai_create_ga_audience.htm&release=264.0.0&type=5)**  
    To segment your Marketing Cloud Engagement contacts based on dimensions, metrics, and events, create an audience in Google Analytics.
- **[Track a Google Analytics Audience](https://help.salesforce.com/s/articleView?id=mktg.mc_gai_select_ga_audiences.htm&release=264.0.0&type=5)**  
    To use a Google Analytics audience as an entry source in Journey Builder, create the audience in Google Analytics, and then add it to the Marketing Cloud Engagement integration. When you connect an audience to Engagement, it synchronizes the audience automatically or according to a schedule that you set.
- **[Share an Audience with Another Business Unit](https://help.salesforce.com/s/articleView?id=mktg.mc_gai_share_audiences.htm&release=264.0.0&type=5)**  
    When you link Marketing Cloud Engagement with Google Analytics 4, the GA4 audiences are available to every business unit that has the same enterprise ID (EID). You can choose which business units are able to access these audiences.
- **[Use an Audience Data Extension in a Journey Entry Step](https://help.salesforce.com/s/articleView?id=mktg.mc_gai_use_ga_audience_for_journey_entry.htm&release=264.0.0&type=5)**  
    When you import a Google Analytics audience, Marketing Cloud Engagement creates a data extension based on the data associated with the audience. You can use the data extension to add an audience into a journey.

#### See Also

- [GA360 Use Case](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_ga360_use_case.htm&language=en_US)
- [Contact Builder Data Sources](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_data_sources.htm&language=en_US)
- [Synchronized Data Sources in Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_data_integration_for_your_account_with_synchronized_data_sources.htm&language=en_US)