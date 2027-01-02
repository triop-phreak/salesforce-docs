---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e7008a360511709cba1efb1a3bf82ad5a4fc0347dc5bd257f731a1069450c4b
title: Decision Explainer Tooling API Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/decision-explainer/decision-explainer-bre-tooling-objects-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/decision-explainer-bre-tooling-objects-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cb98ecb6b69d4b9ef03214380dfa211a059f50149cb860e797ed533bfc4148c
products:
  - Industry Solutions
---

# Decision Explainer Tooling API Objects

Tooling API exposes metadata used in developer tooling that you can access through REST or SOAP. Tooling API’s SOQL capabilities for many metadata types allow you to retrieve smaller pieces of metadata.

| Required Editions                                                                         |
| ----------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                        |
| Available in: **Enterprise**, **Professional**, **Unlimited**, and **Developer** Editions |

- **[ExplainabilityMsgTemplate](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-explainabilitymsgtemplate.md)**

  Represents the template that contains the decision explanation message for a specified element type. This object is available in API version 56.0 and later.

- **[ExpressionSetMessageToken](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-expressionsetmessagetoken.md)**

  Represents a token that's used in an explainability message template. The token can be replaced with an expression set version resource that the template is used in. This object is available in API version 59.0 and later.

**See Also**

- [_Developer Guide_: Introducing Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm)
