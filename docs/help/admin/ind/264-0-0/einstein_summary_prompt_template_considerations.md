---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba8ad4f00f488a7b859ca7bc995ab5570a2adfc5dfef421c975f4f694579c534
title: Considerations for Prompt Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/einstein_summary_prompt_template_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.einstein_summary_prompt_template_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fb4beb09bd1b8021add7827faaecebe563b2601cb0f74dcd50f3444dfddd5ab
description: Prompt templates are available in AI Summary based on specific conditions. Make a note of the conditions required to successfully integrate your prompt templates with AI Summary.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations for Prompt Templates

Prompt templates are available in AI Summary based on specific conditions. Make a note of the conditions required to successfully integrate your prompt templates with AI Summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.einstein_summary_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access AI Summary (formerly Einstein Summary) in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

Review these considerations when you create a prompt template for AI Summary. For more information on creating a new prompt template, see [Create a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&type=5&language=en_US).

- AI Summary supports these prompt template types:
    - **Record Summary - Standard or Custom**: Support this template type in the component to allow for single-object processing. Set the object type to 'Account' to utilize the prompt template and bypass the single-record limitations of Record Summary. Define the specific object type and apply the template to help universal single-object functionality.
    - **Field Generation - Standard or Custom**: Use this prompt template type to save the generated summary into a specific field. Create a Field Generation prompt and specify the target field where you want to save the summary.
    - **Flex - Standard or Custom**: Use the Flex prompt template to generate highly informed and complex outputs, to ground your prompt with up to five different resources such as an account, opportunity, file, contact, or plain text. Empowers, you to create sophisticated apps, such as automatically generating a personalized email by drawing on information from multiple sources.
    - **User Summary** Design the User Summary prompt template for the AI Summary component, typically for use on the Home page. Empower contact center executives to generate AI-driven insights for identifying and prioritizing top leads and opportunities. Use context service data to optimize their daily work flow and focus.
- AI Summary supports all input sources available in the Prompt Builder, including Flows, Apex, Context Service, and Objects and Fields.
- AI Summary shows only active prompt templates.
- If a prompt template's object is the same as a record page's object, the template is available for selection in AI Summary. For example, if you create a prompt template by using the Account object, it is available on Account record pages in AI Summary.
- Fields enabled for AI Summary must support the character limit defined in the prompt template.
- When your flex template involves multiple sObjects (like Account and Opportunity), you can place it on any or all of those objects. If the flex template uses any plain text input, you must include an sObject to support it. Files are the exception: you can create a flex template with only Files, and you can place that template on any sObject.
- When you use flex templates that require a file input, the file selection behavior differs based on the interface: the mobile app only supports selecting existing Salesforce files; it cannot upload files directly from the local device. However, in Lightning Experience, you can select either the existing organizational files or upload files directly from your local computer.
- In Flex, input sources are currently limited to files, free text, and sObjects. If a Flex template includes other sources, such as data model objects (DMOs) or Data Graphs, the component won't display those templates or accept input.
- If you're planning to work with sales email, enable built-in prompt template for Sales email. From Setup, in the Quick Find box, enter Einstein for Sales, and then **Turn on Sales Emails**.

#### See Also

- [Trailhead Module: Prompt Builder Basics](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics)
- [Apex Code Review](https://help.salesforce.com/s/articleView?id=platform.code_about.htm&type=5&language=en_US)
- [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US)