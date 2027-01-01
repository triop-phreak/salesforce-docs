---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd0370841619dd66b9963399cce114996382356591f6cae2021a0821c92ef635
title: Form Handlers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_form_handlers.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_form_handlers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a7a40aaea12d10e9a55d9d971c08bd303a07dac1750c7053b88bf9c8b661613
description: Form handlers are an alternative to hosted forms that you create in Account Engagement. You can use a form handler to integrate your third-party or custom forms and track submission data.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Form Handlers

Form handlers are an alternative to hosted forms that you create in Account Engagement. You can use a form handler to integrate your third-party or custom forms and track submission data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

Use a form handler instead of a hosted form when you want to:

- Completely control the look and feel of your forms
- Post form submission data to more than one database
- Integrate Account Engagement with your existing forms
- Use a third-party form tool

- **[Considerations for Using Form Handlers](https://help.salesforce.com/s/articleView?id=mktg.pardot_considerations_for_using_form_handlers.htm&release=264.0.0&type=5)**  
    Before using form handlers, keep these considerations in mind.
- **[Create a Form Handler](https://help.salesforce.com/s/articleView?id=mktg.pardot_create_form_handler.htm&release=264.0.0&type=5)**  
    To post data from third-party forms back to Account Engagement, configure a form handler.
- **[Add a Honeypot Field to External Forms](https://help.salesforce.com/s/articleView?id=mktg.pardot_forms_add_honeypot.htm&release=264.0.0&type=5)**  
    A honeypot is a hidden field that is visible to bots but not humans. When a bot fills out a form, the bot sees the hidden field and fills it out. Account Engagement rejects submissions that contain a value in the honeypot field. You can add the honeypot field to your external forms that you have integrated with form handlers.
- **[Disable Activity Throttling for Form Handler Submissions](https://help.salesforce.com/s/articleView?id=mktg.pardot_forms_disable_throttling.htm&release=264.0.0&type=5)**  
    Although Account Engagement captures submitted data for each submission, visitor activities and autoresponder emails are throttled to prevent rapid submissions from spawning duplicate activities and emails. For example, if prospects submit a form handler again to correct their name, you don’t want them to receive the autoresponder email again. If you want to allow multiple activities and autoresponder emails, disable this behavior on a per-form-handler basis.
- **[Integrate Form Handlers with Web-to-Lead Forms](https://help.salesforce.com/s/articleView?id=mktg.pardot_forms_integrate_web_to_lead.htm&release=264.0.0&type=5)**  
    Use a form handler with an existing Salesforce Web-to-Lead form to track campaigns and sources in the micro-level web analytics available in Account Engagement. The integration posts form data to both Salesforce and Account Engagement almost simultaneously.