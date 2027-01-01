---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f8c87d45feea6fab258297d09e288937c7f6353dd679f35a6de3512a309720d
title: Considerations When Managing WhatsApp Templates in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_whatsapp_template_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_template_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f0a69429ae62dfa0b8a62aa8afd473ff6b616c921ff9d8a451504a3c1e33c18
description: Review these considerations when determining whether to manage WhatsApp templates in Salesforce or Meta.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Considerations When Managing WhatsApp Templates in Salesforce

Review these considerations when determining whether to manage WhatsApp templates in Salesforce or Meta.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:</td></tr></tbody></table>

- While template creation and management are supported in both Salesforce and Meta, we strongly recommend that you create and manage your WhatsApp templates directly in Salesforce. Managing WhatsApp templates in Salesforce offers these benefits.
    - Minimizes synchronization issues between Salesforce and Meta.
    - Improves messaging reliability.
    - Increases work efficiency.
    - Shares the context of the template with the service rep in the Enhanced Conversation component.
- After you activate a messaging template in Salesforce, it’s sent to Meta for approval. To ensure that Meta knows which Salesforce org should receive the approved template, associate a unique WhatsApp Business Account (WABA) to your org. A test org and a production org should each be associated with a unique WABA, for example.
- If you edit an existing WhatsApp template in the Messaging Component Builder in Salesforce, a new template with your changes is sent to Meta for approval. This new template is saved in a specific format: SFDC\_OrgID\_UUID.
    - If you want to make an additional edit, be sure to edit the new version with the SFDC prefix.
    - It takes 24-48 hours for your edits to be approved in a new template.
    - If the old template was saved to a notification messaging component, it gets replaced by the new component with the SFDC prefix automatically.
- Editing isn't supported for these template types: Authentication, Media Card, Request Phone Number, and Location templates that include a header. To change one of these template types, recreate the template.
- Meta allows you to update a template once in a 24 hour period. Any additional changes in the same 24 hour period will cause the template to get stuck in a pending state.
- We strongly encourage you to edit all messaging templates in Salesforce. If instead you use your WABA to edit a template that’s managed by Salesforce, the notification messaging component in Salesforce becomes out of sync. If you already edited a template in Meta, follow these tips to fix any sync issues:
    - To get the latest version in Salesforce, re-create the changes in Salesforce and activate the template, which publishes the changes (under a new template formatted as SFDC\_OrgID\_UUID) in Meta and then sent back to Salesforce.
- In Salesforce, you can prepare WhatsApp templates with the Utility and Marketing template categories.
- While approving a template, Meta can change the template category. If needed, appeal that decision in your WABA. You can’t change a template’s category in Salesforce.
- WhatsApp templates created in Salesforce don’t support template insights.