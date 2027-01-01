---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05821a4f1aa741a38b5b77663d12f30f4e664497519e46a4a646871a607a430c
title: Create Dynamic WhatsApp Messaging Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_dynamic_whatsapp_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dynamic_whatsapp_flows.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eacb4edc0113d506987ba79fe254bded4f94ade4e6aa09fbb01f6715d371b818
description: Go beyond simple data collection. Transform your WhatsApp Flows into dynamic, data-driven experiences to drive higher customer engagement and conversion rates. Based on input data and user responses, adapt the message content and screens. For example, offer personalized interest rates based on the user’s credit history or dynamically render the next screen in a WhatsApp Flow based on a user’s response in the previous screen.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Create Dynamic WhatsApp Messaging Content

Go beyond simple data collection. Transform your WhatsApp Flows into dynamic, data-driven experiences to drive higher customer engagement and conversion rates. Based on input data and user responses, adapt the message content and screens. For example, offer personalized interest rates based on the user’s credit history or dynamically render the next screen in a WhatsApp Flow based on a user’s response in the previous screen.

**Where:** This change applies to:

- Unified WhatsApp in Enterprise and Unlimited Editions.
- Service Cloud WhatsApp. [View required editions](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&language=en_US).

**When:** This change goes live on May 5, 2026.

**How:** To create a dynamic WhatsApp Flow, add a Flow format to an Apex-based form messaging component. Configure the Flow format to show rich content–such as a header, body, and footer.

![The Messaging Component Builder open to a page where someone is building a Dynamic WhatsApp Flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/messaging_component_whatsapp_dynamic_flow_config.png)

To show different content based on selections, use conditional logic. For example, the selection on one screen determines the content and layout of the next screen. To personalize the message for each customer, add dynamic references that populate Flow properties with values from input parameters.

![An example of using conditional logic to build a Dynamic WhatsApp Flow in the Messaging Component Builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/messaging_new_elements_and_attributes.png)

To launch the dynamic WhatsApp Flow from a WhatsApp template, add a Complete Flow button to the WhatsApp template.

#### See Also

- [_Salesforce Help:_ Dynamic WhatsApp Flows](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_dynamic_flows.htm&language=en_US)