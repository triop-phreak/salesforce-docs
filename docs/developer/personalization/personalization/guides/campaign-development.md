---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf63d2c6cf6e7173da20415d6596c8526f13ab9d86269aaa2bb4b0ec76ec1f4c
title: Campaign Development in Marketing Cloud Personalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/campaign-development.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2dd89775fe3fbc19dd1e82719610779bdcbd294028894090dd83b3eab07aa4ee
products:
  - Salesforce Personalization
---
# Campaign Development in Marketing Cloud Personalization

After implementing Marketing Cloud Personalization, developers need to shift focus from data ingestion to cross-channel use case execution and enablement. Along with being business user-friendly, Personalization's [Campaign & Templates system](https://developer.salesforce.com/docs/marketing/personalization/guide/campaign-development/web-campaigns-templates.md) also empowers developers to determine what data and what level of flexibility a business user has access to.

## Personalization Campaign Types

Personalization campaigns can be broken down into the following four types.

- **Web Campaigns:** To support web campaigns, developers are responsible for integrating Personalization with the client's website (or websites) and developing web templates that business users can leverage to build out campaigns, including A/B/n and rules-based tests.

  **note:** - For information on integrating Personalization with your website, refer to the [Personalization Web Integration documentation](https://developer.salesforce.com/docs/marketing/personalization/guide/web-integration.md).
  - For information on how to leverage campaign templates, refer to the [Web Templates documentation](https://developer.salesforce.com/docs/marketing/personalization/guide/campaign-development/web-campaigns-templates.md).

- **Server-Side Campaigns:** Developers can configure templates specifically for server-side campaigns by leveraging a similar approach as web campaigns. A business user can still control test configuration and setup but collaborates more closely with their development team to leverage Personalization's [Event API](https://developer.salesforce.com/docs/marketing/personalization/guide/event-api/event-api.md) correctly for their campaign execution.

  **note:** For information on building a Server-Side Campaign from a template, refer to the [Server-Side Templates documentation](https://developer.salesforce.com/docs/marketing/personalization/guide/campaign-development/server-side-campaigns-templates.md)

- **Email Campaigns:** Although email campaigns are developed through the Personalization UI, they require some basic knowledge of HTML. Depending on the business users' capabilities, developers could have limited or no involvement in open-time email campaign development.

  **note:** For information on configuring Open-time Email campaigns, see [Open Time Email Campaigns](https://help.salesforce.com/s/articleView?id=sf.mc_pers_email_campaign.htm) on the Salesforce Help site.

- **Mobile Campaigns:** Personalization can support campaigns for display on mobile devices by using responsive HTML (HTML5) in its standard web templates feature or through integration with native iOS and Android mobile apps.

  **note:** For information on the Personalization Mobile SDK, refer to the [Personalization Mobile Integrations documentation](https://developer.salesforce.com/docs/marketing/personalization/guide/mobile-integration.md).

## See Also

- [_Salesforce Help_: Open Time Email Campaigns](https://help.salesforce.com/s/articleView?id=sf.mc_pers_email_campaign.htm)
