---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b80cb6b9cfac5b11a37148f6fd56cd290d0df73dbc2351af7db4ecdee6a78f1
title: Help AI Agents Understand Your Org Metadata with AI-Generated Descriptions (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_customization_general_ai_descriptions_beta.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_customization_general_ai_descriptions_beta.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f67e7789120919ef31df1f6bf9b2589d401ac17a3c2ac5cda748cac77ec2e38
description: Give your AI agents clearer context without the manual documentation overhead. You can now generate plain-language, semantically rich descriptions for standard and custom objects based on their names, fields, relationships, validation rules, and existing descriptions. Clear summaries of complex metadata help AI agents select the right objects more accurately and make your org easier for you and other admins to understand.
products:
  - Cross Cloud
release: "264"
---
# Help AI Agents Understand Your Org Metadata with AI-Generated Descriptions (Beta)

Give your AI agents clearer context without the manual documentation overhead. You can now generate plain-language, semantically rich descriptions for standard and custom objects based on their names, fields, relationships, validation rules, and existing descriptions. Clear summaries of complex metadata help AI agents select the right objects more accurately and make your org easier for you and other admins to understand.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note AI-Generated Descriptions is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** This feature is available on a staggered basis starting in December 2026.

**Who:** To turn on and view AI-generated descriptions, you need the Customize Application permission.

**How:** From Setup, in the Quick Find box, enter Metadata, and then select **Metadata Enrichment**. Turn on Einstein, and then turn on AI-Generated Descriptions (Beta). Salesforce generates descriptions for your existing custom and standard objects in the background. To check the status of the job, see the Background Jobs page in Setup.

AI-generated descriptions appear in the AI-Generated Description column in Object Manager (1). To see an object's full description, select the object to open its detail page. The AI-generated description appears in its own field, separate from the standard Description field, so your existing documentation stays intact. AI-generated descriptions are read-only.

![Object Manager page highlighting an AI-generated description for an object and the Generate AI Descriptions button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/customization/ai_generated_descriptions_obj_manager.png)

Developers can retrieve and deploy AI-generated descriptions by using Metadata API. Salesforce treats these descriptions as system-generated, so the descriptions are replaced the next time you regenerate them.

Salesforce doesn't generate descriptions for objects installed from a managed or unlocked package. If you turn off AI-Generated Descriptions, Salesforce stops generating descriptions, and existing descriptions remain in place.

#### See Also

- [_Salesforce Help_: Enhance Your Org Metadata with AI-Generated Descriptions (Beta)](https://help.salesforce.com/s/articleView?id=platform.ai_generated_descriptions.htm&type=5&language=en_US)