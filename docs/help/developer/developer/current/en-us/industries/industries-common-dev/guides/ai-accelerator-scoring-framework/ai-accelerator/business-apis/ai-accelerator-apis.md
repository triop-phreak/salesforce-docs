---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd48cf95321876ed9eb6328175a4da9f91773a08fb4926c41fe4fb679a01b562
title: AI Accelerator Business REST APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/ai-accelerator/business-apis/ai-accelerator-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ai-accelerator-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f971b9584a6f749735b55a870104b04f379abfa525c20d514028448a6783bb24
products:
  - Industry Solutions
---

# AI Accelerator Business REST APIs

Use the AI Accelerator Business APIs to get real-time score predictions for a machine learning use case model. You can access AI Accelerator APIs using REST endpoints. These REST APIs follow similar conventions as Connect REST APIs.

## Overview

AI Accelerator is a real-time scoring platform that is meant to help you accelerate the development of use cases in Industries cloud applications and integrate with the underlying platforms, such as Einstein Discover (ED), Einstein Platform (EP), and Next Best Action (NBA).

You can pass the results from one platform to another and use the unique features of multiple platforms.. Some examples of such use cases include:

- In Comms Cloud, predict whether a customer switches to another service provider or not.
- In Health Cloud, predict if a patient shows up for a doctor’s appointment.
- In Consumer Goods Cloud, predict which store visits can maximize profits.

To understand the architecture, authentication, rate limits, and how the requests and responses work, see [Connect REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_what_is_chatter_connect.htm).


Available resources are:

| Resource                                 | Description                                                                                                                                                                         |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/connect/aiaccelerator/predictions`     | Retrieve real-time scores prediction for a machine learning use case.                                                                                                               |
| `/connect/aiaccelerator/recommendations` | Get recommendations with Einstein Next Best Action. You can now work on actionable next steps with a unified, synchronized view of real-time score predictions and recommendations. |

- **[Resources](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ai-accelerator-apis-resources.md)**

  Here’s a list of AI Accelerator API resources.

- **[Request Bodies](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ai-accelerator-apis-requests.md)**

  Here’s a list of AI Accelerator API request bodies.

- **[Response Bodies](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ai-accelerator-apis-responses.md)**

  Here’s a list of AI Accelerator API response bodies.
