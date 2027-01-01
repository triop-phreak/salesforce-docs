---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3357bae40c282c71659e0cec22ebf176c875f8bd4e083a4eac213ec3ed5a47f8
title: Einstein Assistant in Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_einstein_assistant.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_einstein_assistant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b96513dc8fa7ed6909b64a48e4d47c20dfdc0702464b085bdaddd3458728e9b
description: Use Content Creation for Account Engagement, powered by Einstein to draft forms and landing pages and to create email subject lines, headers, and body copy. The Einstein Assistant prompts you to describe what you want to draft. The more specific you are, the more useful and accurate your results. The Einstein Assistant window appears when you create a landing page, form, or email, or edit an existing one. After acknowledging you’re about to use generative AI, Einstein is ready to help. If you don’t see the assistant window, ask your admin to enable it in Einstein Generative AI Setup.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Einstein Assistant in Account Engagement

Use Content Creation for Account Engagement, powered by Einstein to draft forms and landing pages and to create email subject lines, headers, and body copy. The Einstein Assistant prompts you to describe what you want to draft. The more specific you are, the more useful and accurate your results. The Einstein Assistant window appears when you create a landing page, form, or email, or edit an existing one. After acknowledging you’re about to use generative AI, Einstein is ready to help. If you don’t see the assistant window, ask your admin to enable it in Einstein Generative AI Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement</span> <strong class="uicontrol">Advanced</strong> or <strong class="uicontrol">Premium</strong></td></tr></tbody></table>

Einstein chat history is retained per account, per record, and per tab with the asset. For example, if you create an email using Einstein, you see the history for that email when you edit it. However, you don’t see that history when you create another email. Currently, Einstein Assistant supports English, French, German, Japanese, Portuguese (Brazil), and Spanish.

## Drafting Landing Pages

Based on your prompt entry, Einstein suggests a name, tags, a title, and a description. You can accept or redraft the elements individually. For the description, you can edit the suggested text to fully customize it. A diamond next to a field indicates that the information was drafted using Einstein Assistant.

If Einstein can’t help you with a task, you’re notified in the chat window. For example, when you continue to select a form or content layout, Einstein lets you know it's unable to help with that part of the process, and to continue on your own until Einstein can help.

## Creating Forms

Based on your prompt entry, Einstein suggests a name and tags. Einstein can’t help you with the Fields tab, but can help you with the Look and Feel tab description, headlines, and paragraphs. Einstein can help you draft details in the Completion Actions tab.

## Writing Emails

On the Account Engagement Email tab, you can use Einstein in the Drafts section. For list emails and list email drafts, use Einstein to draft a subject line, header, and body copy paragraphs in the editor. When Einstein provides the information that you want to use, copy it from the prompt to where you want to use it in your email. When you save your draft and continue to the Sending page, you can modify the description and subject line.

- **[Configure Einstein Generative AI](https://help.salesforce.com/s/articleView?id=mktg.mcae_einstein_genai_setup.htm&release=264.0.0&type=5)**  
    Enable Einstein generative AI to help draft forms, landing pages, and email subject lines and body copy. You can remove a business unit or disable the Einstein Generative AI option completely at any time. The feature isn’t enabled by default.