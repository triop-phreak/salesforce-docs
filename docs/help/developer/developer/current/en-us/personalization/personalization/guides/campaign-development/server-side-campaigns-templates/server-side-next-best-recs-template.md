---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b4b9fc66c6fe5652e7192db779eab80e5e4071f6f5f8821338fa56ed9e39076
title: Sales/Service Cloud Connector - Next Best Recommendations Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/server-side-campaigns-templates/server-side-next-best-recs-template.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/server-side-next-best-recs-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4f89cbb4ca1dcdaf79349801a35f02cec67b667441ae05422b48f0badac996b
products:
  - Salesforce Personalization
---
# Sales/Service Cloud Connector - Next Best Recommendations Template

The Marketing Cloud Personalization CRM Recommendations template is designed for use alongside the Next Best Recommendations component of the connector for Sales and Service Clouds. When configuring the template, it is important that you only modify the following parts.

- Maximum items returned
- Recommended `itemType` (`Product`, `Blog`, `Article`, and so on.)

Any changes to the template outside the preceding areas could break the component's ability to render the response. As noted in the [business user documentation](https://help.salesforce.com/s/articleView?id=sf.mc_pers_salesforce_sales_service_cloud_connector_server_side_campaign_next_best_offers.htm), impression, and click data is currently not sent back to Personalization Campaign from CRM.

## Prerequisites

To use the following server-side template, you need Personalization Connector for Sales and Service Cloud **version 1.8 or later**. If you're unsure of your CRM package version, you can check your package version by doing the following.

1. Log into your Sales/Service Cloud account.
2. Navigate to the Setup page by clicking the gear icon in the top-right corner and then **Setup**.
3. In the left-hand navigation menu, select **Apps** > **Packaging** > **Installed Packages**.
4. Search for "Personalization Connector for Sales and Service Cloud".

The package version number is listed alongside the package name.

If you're running **version 1.5 or lower**, you can upgrade your AppExchange package by navigating to the [connector AppExchange page](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N3u00000OMyyQEAT), downloading the latest version, and then selecting **Upgrade for all users** when prompted.

If you're running **version 1.6 or 1.7**, you have to uninstall your existing package and reinstall the latest version. After you've upgraded to version 1.8, you will not need to uninstall the package for future updates, as you become eligible for the upgrade option outlined for those users on version 1.5 or lower.

For instructions on upgrading your package, see [Install Personalization Connector for Sales and Service Clouds](https://help.salesforce.com/s/articleView?id=sf.mc_pers_salesforce_sales_service_cloud_connector_install.htm) on the Salesforce Help site.

## Server-Side Code

The following code sample contains Typescript code for the Personalization CRM Recommendations template.

```typescript
import { RecommendationsConfig, recommend } from "recs";

export class ServerSideCRMRecTemplate implements CampaignTemplateComponent {
  /**
   * Developer Controls
   */

  @hidden(true)
  maximumNumberOfItems: 2 | 4 | 6 = 4;

  /**
   * Business-User Controls
   */

  datafield: string = "recs";

  @title(" ")
  recsConfig: RecommendationsConfig = new RecommendationsConfig()
    .restrictItemType("Product")
    .restrictMaxResults(this.maximumNumberOfItems);

  run(context: CampaignComponentContext) {
    this.recsConfig.maxResults = this.maximumNumberOfItems;

    return {
      itemType: this.recsConfig.itemType,
      serverSideMessages: [
        {
          dataMap: {
            [this.datafield]: recommend(context, this.recsConfig),
          },
        },
      ],
    };
  }
}
```
