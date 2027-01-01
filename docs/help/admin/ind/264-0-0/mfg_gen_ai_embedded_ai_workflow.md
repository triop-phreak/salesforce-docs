---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f4fc1fbd7f49234453e1532637f09c73b39aff1587a7d7acaa45b9862d950c8
title: Einstein Summary Setup in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_embedded_ai_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_embedded_ai_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: beeb95048c3bce6d87f5c1f387e082d112eb2230f9058e674e4cfc0f3d33d2b3
description: The Einstein Summary component, powered by prompt templates, brings AI-powered summaries to key record pages in Manufacturing Cloud. Add the Einstein Summary component to frequently-used record pages to help users get concise, AI-generated summaries that condense large volumes of data.
products:
  - Manufacturing
release: "264"
---
# Einstein Summary Setup in Manufacturing Cloud

The Einstein Summary component, powered by prompt templates, brings AI-powered summaries to key record pages in Manufacturing Cloud. Add the Einstein Summary component to frequently-used record pages to help users get concise, AI-generated summaries that condense large volumes of data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

## Set Up Data 360

Data 360 helps you ingest, harmonize, and analyze your data at scale. Some Einstein generative AI features, such as Einstein Trust Layer, work only when Data 360 is provisioned and enabled in your org. Set up Data 360 to use the Einstein Summary component.

Some prompt templates, such as Summarize Asset Telematics and Services Data, use data that's stored in some data model objects (DMOs) in Data 360. Make sure that you ingest data from external sources in to the DMOs, such as Asset Telematics Event, Asset Fault Code Mapping, and Asset Performance Summary.

See [Set Up Data 360 for Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_intro.htm&release=264.0.0&type=5 "Connect, harmonize, and analyze your asset, customer, sales, and service data at scale by setting up Data 360 for Manufacturing Cloud. Easily start your implementation by installing the Manufacturing data kit that comes with predefined data streams and calculated insights. Ingest asset operations and back-office data from different sources into Data 360 by using data model objects. Harmonize, query, transform, and segment your data. Empower sales and service teams to make data-driven decisions, optimize business operations, maximize asset operational performance, and elevate customer satisfaction.").

## Set Up Einstein Generative AI

Einstein Generative AI is a suite of features that includes Prompt Builder and the Einstein Summary component. To use generative AI features, you must first turn on Einstein in Setup.

Einstein Trust Layer is a secure data architecture that's built into the Salesforce platform to help you safely explore and use generative AI features. It includes a set of data security and privacy controls that helps Einstein to deliver AI that’s securely grounded in your data, without introducing potential security risks. Based on your privacy and security requirements, configure the Einstein Trust Layer settings in Setup.

To collect Einstein generative AI audit and feedback data, configure Einstein Feedback settings in Setup.

See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).

## Enable Manufacturing Generative AI

To configure and use the prompt templates for manufacturing, turn on Manufacturing Generative AI in Setup.

## Set Up Context Service

Some predefined prompt templates use context definitions to dynamically and safely ground prompts with CRM data. Context definitions consist of the canonical structure of data that's required for summarization. Context definitions retrieve data from Salesforce objects and Data 360 data model objects and ground prompts. Grounding provides large language models (LLMs) the context to create accurate, up-to-date summaries.

Set up Context Service to use context definitions for AI-based summaries. See [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US).

## Assign Permission Sets

Grant users the permissions to set up and use Prompt Builder and Context Service features.

Grant users the right level of access to the records that they want to summarize and their related records. See [Prompt Templates for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_prompt_templates.htm&release=264.0.0&type=5 "Prompt Builder helps you safely build, test, and fine-tune reusable prompt templates to power fast, AI-enabled workflows across your business. Use prompt templates that securely connect your business data with large language models (LLMs) to create relevant, trusted content at scale. Manufacturing Cloud comes with a library of prompt templates that are grounded in your manufacturing CRM data.").

Assign permission sets to use the required features in Data 360. See [Data 360 Standard Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5&language=en_US).

## Explore Prompt Templates for Manufacturing

Prompt Builder helps you build, test, and manage prompt templates to get consistent, information-rich, and high-quality AI-generated outputs. Prompt templates are reusable, structured prompt formats that include data placeholders, specific instructions, and contextual information to shape an LLM's response.

The Einstein Summary component works with prompt templates to generate predictable, relevant record summaries based on a large number of data sources, such as Salesforce objects and data model objects.

Manufacturing Cloud comes with predefined prompt templates that you can use with the Einstein Summary component on key record pages such as Asset and Sales Agreement. See [Prompt Templates for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_prompt_templates.htm&release=264.0.0&type=5 "Prompt Builder helps you safely build, test, and fine-tune reusable prompt templates to power fast, AI-enabled workflows across your business. Use prompt templates that securely connect your business data with large language models (LLMs) to create relevant, trusted content at scale. Manufacturing Cloud comes with a library of prompt templates that are grounded in your manufacturing CRM data.").

## Add the Einstein Summary Component to a Page

Add the Einstein Summary component to a record page by using Lightning App Builder. In the component properties pane, enter a component label and a button label. Select the prompt template types and the prompt templates that can be used with the component. For example, to help key account managers easily analyze sales agreement performance and deviations, you can add the component to a sales agreement record page, select Record Summary as the prompt template type, and select Analyze Sales Agreement Deviations as the prompt template.