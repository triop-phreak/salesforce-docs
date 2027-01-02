---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69fd436a1f212e19b753bd2251b7101e8995f8ffb1739a37a4f0a8fc31ffb7eb
title: Customize the Agent Action UI with Lightning Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/lightning-types/lightning-types.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/lightning-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c5d1fde8a1cf035edc2b65c3ce6d069f4a8680848f6553f91fc6a42900622d4
products:
  - Agentforce
---
# Customize the Agent Action UI with Lightning Types

Enhance the chat response experience by creating custom Lightning types. Use these types to override the default user interface with your own Lightning web components to create a branded, interactive experience. You can override the default UI only for agent actions that use Apex classes as input or output.

For example, here’s one way that you can enhance the agent action output UI with custom Lightning types.

| The default UI for output in an agent action                                                                                                                                                                                              | The customized UI for output in an agent action                                                                                                                                                                                                                     |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ![Agent's response to a flight details request, with no labels, a cluttered and unappealing layout, and no Book Now button.](https://developer.salesforce.com/media/lightning-types-images/UI-Comparision-Output1.png '{"class": "image-sm image-framed"}') | ![Agent's response to a flight details request, featuring clear labels, an appealing layout, a highlighted discount, and a prominent Book Now button.](https://developer.salesforce.com/media/lightning-types-images/UI-Comparision-Output2.png '{"class": "image-sm image-framed"}') |

**See Also**

- [Examples of Custom Lightning Types](https://developer.salesforce.com/docs/ai/agentforce/guide/lightning-types-examples.md)
