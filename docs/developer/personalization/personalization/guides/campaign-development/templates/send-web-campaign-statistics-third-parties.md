---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e860753191c7e3d0b54d1e2f93b76fd74e1b99024e8875ff1a8ac36879901592
title: Sending Campaign Statistics to Third Parties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/templates/send-web-campaign-statistics-third-parties.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/send-web-campaign-statistics-third-parties.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71c40941e6098378b13ef1113cc8a7cba1e8bc05119845ceb7f35355d3a6abd7
products:
  - Salesforce Personalization
---
# Sending Campaign Statistics to Third Parties

With Marketing Cloud Personalization, you can gain valuable insights into the performance of your Personalization campaigns. By analyzing impressions, clickthrough rates, dismissals, and recommended items, you can make informed decisions on optimizing your campaigns for better results. This data helps you increase the effectiveness of your campaigns and achieve your goals.

In addition to using Personalization campaign statistics, many organizations find using third-party analytics software to track campaign effectiveness helpful. This article outlines how to access campaign statistic event data from Personalization. You can use this method to format events for third-party tracking systems like Google Analytics and Adobe Analytics.

When tracking campaign statistics, whether using the [Campaign Stats Gear](https://developer.salesforce.com/docs/marketing/personalization/guide/campaign-stats-tracking.md) or not, the `OnStatSend` custom event is triggered and includes the following information.

```typescript
{
  campaignStat: CampaignStat;
  campaignResponse: CampaignResponse;
}
```

The `campaignStat` object is the actual statistic tracked by Personalization. The `campaignResponse` object contains all the data returned from the server for the associated campaign in the `campaignStat`. The `campaignResponse` object has the following structure.

```typescript
{
  campaignId: string;
  campaignJavascriptContent: string;
  campaignName: string;
  campaignType: string;
  experienceId: string;
  experienceName: string;
  experienceSourceCode: string;
  payload: {};
  state: string;
  templateNames: string[];
  type: string;
  userGroup: string;
};
```

The following code snippets illustrate how to listen for the `OnStatSend` custom event in a Personalization sitemap.

```javascript
const storedCampaignStats = [];
document.addEventListener(SalesforceInteractions.mcis.CustomEvents.OnStatSend, (event) => {
  const isThirdPartyLoaded = false;

  const statType = event.detail.campaignStat.stat;
  const isControl = event.detail.campaignStat.control;
  const campaignId = event.detail.campaignResponse.campaignId;
  const experienceId = event.detail.campaignResponse.experienceId;

  if (isThirdPartyLoaded) {
    // send campaign stat to third party
  } else {
    // store campaign stat to send later when third party loaded
    storedCampaignStats.push({ statType, isControl, campaignId, experienceId });
  }
});
```

```javascript
const storedCampaignStats = [];
document.addEventListener(Evergage.CustomEvents.OnStatSend, (event) => {
  const isThirdPartyLoaded = false;

  const statType = event.detail.campaignStat.stat;
  const isControl = event.detail.campaignStat.control;
  const campaignId = event.detail.campaignResponse.campaignId;
  const experienceId = event.detail.campaignResponse.experienceId;

  if (isThirdPartyLoaded) {
    // send campaign stat to third party
  } else {
    // store campaign stat to send later when third party loaded
    storedCampaignStats.push({ statType, isControl, campaignId, experienceId });
  }
});
```

## See Also

- [Tracking Personalization Web Campaign Statistics](https://developer.salesforce.com/docs/marketing/personalization/guide/campaign-stats-tracking.md)
- _Salesforce Help_: [Reports and Analytics](https://help.salesforce.com/s/articleView?id=sf.mc_pers_report_analytics.htm)
