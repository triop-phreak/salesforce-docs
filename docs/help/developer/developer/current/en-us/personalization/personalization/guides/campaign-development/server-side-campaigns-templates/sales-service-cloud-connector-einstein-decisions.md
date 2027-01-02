---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f0cdc7d639efc575307c9c67d1c015038f1a93100bf948695b6cbc3ec8f0b9f
title: Sales/Service Cloud Connector - Einstein Decisions Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/server-side-campaigns-templates/sales-service-cloud-connector-einstein-decisions.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/sales-service-cloud-connector-einstein-decisions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fb063cce598fbc9ea0d5991bbde651e9562ec6fbe732a143d7f01908e8bda79
products:
  - Salesforce Personalization
---
# Sales/Service Cloud Connector - Einstein Decisions Template

The Marketing Cloud Personalization CRM Einstein Decisions template is designed for use alongside the Next Best Action component of the [connector for Sales and Service Clouds](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GFjhsUAD). When configuring the template, code available below, it is important that you only modify the following parts:

- Maximum promotions returned

Any changes to the template outside the preceding areas could break the component's ability to render the response. As noted in the [business user documentation](https://help.salesforce.com/s/articleView?id=sf.mc_pers_salesforce_sales_service_cloud_connector.htm), impression, and click data is currently not sent back to Personalization Campaign from CRM.

## Prerequisites

To use the following server-side template, you need Personalization Connector for Sales and Service Cloud **version 2.0**. If you're unsure of your CRM package version, you can check your package version by doing the following.

1. Log into your Sales/Service Cloud account.
2. Navigate to the Setup page by clicking the gear icon in the top-right corner and then **Setup**.
3. In the left-hand navigation menu, select **Apps** > **Packaging** > **Installed Packages**.
4. Search for "Personalization Connector for Sales and Service Cloud".

The package version number is listed alongside the package name.

If you're running **version 1.5 or lower** or **version 1.8 or later**, you can upgrade your AppExchange package by navigating to the [connector AppExchange page](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N3u00000OMyyQEAT), downloading the latest version, and then selecting **Upgrade for all users** when prompted.

If you're running **version 1.6 or 1.7**, you will have to uninstall your existing package and reinstall the latest version. After you've upgraded to version 2.0, you will not need to uninstall the package for future updates, as you will then become eligible for the upgrade option outlined for those users on version 1.5 or lower.

For instructions on upgrading your package, see [Install Personalization Connector for Sales and Service Cloud](https://help.salesforce.com/s/articleView?id=sf.mc_pers_salesforce_sales_service_cloud_connector_install.htm) on the Salesforce Help site.

## Server-Side Code

The following code sample contains Typescript code for the Personalization CRM Recommendations template.

```typescript
import { ContextualBanditConfig, decide } from "corvus";
import { ItemReference, ContentZoneLookup } from "common";

export class PromotionSearchOptions implements Search<string> {
  search(context: GearLifecycleContext, searchString: string): ItemReference[] {
    if (!searchString) {
      return [];
    }
    const promos: Promotion[] = context.services.catalog.findByName(
      "Promotion",
      searchString,
    ) as Promotion[];
    return promos.reduce((allPromos: ItemReference[], promo: Promotion) => {
      const promoItem = {
        itemType: "Promotion",
        id: promo.id,
        label: promo.attributes["name"] != null ? promo.attributes["name"].value : promo.id,
      } as ItemReference;
      allPromos.push(promoItem);
      return allPromos;
    }, []);
  }
}

export class EinsteinDecisionsTemplate implements CampaignTemplateComponent {
  @lookupOptions(() => new ContentZoneLookup())
  assetContentZoneOrTag: string;

  @searchOptions((self) => new PromotionSearchOptions())
  @title("Optional Fallback Promotion Selector")
  @subtitle(`Search for a fallback promotion to return if there are no eligible promotions to return for the end user.
   If no fallback is selected, no promotion will be returned. (NOTE: This field is case-sensitive.)`)
  fallbackArm: ItemReference;

  datafield: string = "promotions";
  run(context: CampaignComponentContext) {
    const banditConfig: ContextualBanditConfig = {
      maxResults: 3,
      contentZone: this.assetContentZoneOrTag,
      fallbackArms: this.fallbackArm ? [this.fallbackArm.id] : [],
    } as ContextualBanditConfig;
    return { [this.datafield]: decide(context, banditConfig, null) };
  }
}
```
