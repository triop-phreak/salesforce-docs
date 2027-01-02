---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5057ad344edbe4a2f0cc47bf263797979963765b64b9b017df341b0eab77f0f8
title: Recommendations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/campaign-template-apis/recommendations.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/recommendations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d60df473df7f7df34ee2f76fd94e39b7bc37beae05a8c6f4138611207accc5f
products:
  - Salesforce Personalization
---
# Recommendations

Marketing Cloud Personalization Recommendations uses a default gear to fetch recommendations based on the current user and selected recipe. Ultimately, the Recommendations service supplies all recommendations provided to the applicable gear component contexts in gears.

The Recommendations gear enables you to configure a campaign template to control what a business user can configure to drive recommendations for the template.

## Usage

To use and configure the Recommendations gear in a campaign template, do the following.

1. Add `import { RecommendationsConfig, recommend } from "recs";` to your template's server-side TypeScript. Optionally, to only return item IDs instead of full items, import `recommendIdsOnly` instead of `recommend`.
2. Add a `RecommendationsConfig` property to your template, and determine what to restrict from the business user, if anything.

   - No restrictions:

     ```typescript
     recsConfig: RecommendationsConfig = new RecommendationsConfig();
     ```

   - Restrict business users to be able to recommend only a specific type of catalog items:

     ```typescript
     recsConfig: RecommendationsConfig = new RecommendationsConfig().restrictItemType("Product");
     ```

   - Restrict business users to a specific maximum number of recommendations:

     ```typescript
     recsConfig: RecommendationsConfig = new RecommendationsConfig().restrictMaxResults(4);
     ```

   - Restrict business users to both a specific type of catalog item and a specific maximum number of recommendations:

     ```typescript
     recsConfig: RecommendationsConfig = new RecommendationsConfig()
       .restrictItemType("Product")
       .restrictMaxResults(4);
     ```

   - Restrict business users to a specific type of catalog item and programmatically override an on-page anchor that is used by the recipe:

     ```typescript
     recsConfig: RecommendationsConfig = new RecommendationsConfig()
       .restrictItemType("Product")
       .overrideOnPageAnchor(itemId, itemType);
     ```

3. Use the `recommend` function to use the configuration property of type `RecommendationsConfig` you added.

## Example Templates

The following example depicts the usage of the Recommendations gear in a campaign template.

```typescript
import { RecommendationsConfig, recommend } from "recs";

export class ExampleRecommendationsTemplate implements CampaignTemplateComponent {
  recsConfig: RecommendationsConfig = new RecommendationsConfig().restrictItemType("Product");

  run(context: CampaignComponentContext) {
    return {
      products: recommend(context, this.recsConfig),
    };
  }
}
```

You can also use the `recommendIdsOnly` function to return only the Item IDs in order of relevance, as shown in the following example.

```typescript
import { RecommendationsConfig, recommendIdsOnly } from "recs";

export class ExampleRecommendationsTemplate implements CampaignTemplateComponent {
  recsConfig: RecommendationsConfig = new RecommendationsConfig().restrictItemType("Product");

  run(context: CampaignComponentContext) {
    return {
      products: recommendIdsOnly(context, this.recsConfig),
    };
  }
}
```

The following example shows the `overrideOnPageAnchor` method using a Product from a Triggered Campaign context as an on-page anchor for the recipe.

```typescript
export class ExampleRecommendationsTemplate implements CampaignTemplateComponent {
  recsConfig: RecommendationsConfig = new RecommendationsConfig().restrictItemType("Product");

  run(context: CampaignComponentContext) {
    if (context?.trigger) {
      const triggerContext = context.trigger as CatalogTrigger;

      if (triggerContext?.itemIdsByType?.["Product"]?.length) {
        const productId = triggerContext.itemIdsByType["Product"][0];
        this.recsConfig.overrideOnPageAnchor(productId, "Product");
      }
    }

    return {
      products: recommend(context, this.recsConfig),
    };
  }
}
```

## Locales

If a dataset has locales configured, the Recommendations gear returns items specific to the user's locale. If a user doesn’t have a locale preference, it returns items specific to the dataset's default locale. Any item returned from the Recommendations API is translated into the user's language, provided a locale item specific to that language exists.
