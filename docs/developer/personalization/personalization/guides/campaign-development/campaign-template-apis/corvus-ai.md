---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c646f783927fe9bad6b51361bfb8a0ac841cc137d2561ac49bbd166384a41302
title: Corvus AI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/campaign-template-apis/corvus-ai.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/corvus-ai.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62b35fcae56db574ae368017d99f9b08f708b852b2a07ddbb971a0e0179c398a
products:
  - Salesforce Personalization
---
# Corvus AI

The Corvus AI is a service responsible for training the Contextual Bandit leveraged in Einstein Decisions. That service is made available through the Corvus gear, which allows the fetching of Contextual Bandit arms from within the context of a campaign template.

## Usage

Import `ContextualBanditConfig` into any template and define a configuration, declaring the content zone, maximum number of promotions returned (up to 12), and explicit fallback promotions to use. Optionally, include a filter on which promotions are eligible for the bandit.

Import the `decide` function to be used to request contextual bandit promotions from within the template's `run` method in the server-side TypeScript. The `decide` function adheres to the following type signature.

```typescript
decide(campaignComponentContext, contextualBanditConfig, promotionFilter) => Promotion[]
```

## Example Template

The following is an example template that leverages `ContextualBanditConfig`.

```typescript
import { ContextualBanditConfig, decide } from "corvus";

export class CorvusTemplate implements CampaignTemplateComponent {
  run(context: CampaignComponentContext) {
    const banditConfig: ContextualBanditConfig = {
      contentZone: context.contentZone,
      maxResults: 3,
      fallbackArms: ["arm01"],
    } as ContextualBanditConfig;

    const geoPoint: GeographicPoint = {
      latitude: context.user.location.geographicPoint.latitude,
      longitude: context.user.location.geographicPoint.longitude,
    } as GeographicPoint;
    const geoFence: GeoFence = { radius: 1000, point: geoPoint } as GeoFence;
    const promotionFilter: PromotionFilter = context.services.promotionCatalog
      .promotionFilter(banditConfig.contentZone)
      .withGeoFence(geoFence) as PromotionFilter;
    return {
      promotions: decide(context, banditConfig, promotionFilter),
    };
  }
}
```

## Click Tracking

To properly train the contextual bandit, it is essential to ensure click log generation. The Einstein Decisions global web template automatically tracks click logs and view logs in web campaigns. However, only view logs are tracked automatically in server-side Einstein Decisions campaigns, while clicks require manual tracking.

For instructions on ensuring clicks are correctly tracked, refer to the [Einstein Decisions - Server-Side Template](https://developer.salesforce.com/docs/marketing/personalization/server-side-campaigns-templates/einstein-decisions-server-side-template.md#tracking-click-logs) documentation.
