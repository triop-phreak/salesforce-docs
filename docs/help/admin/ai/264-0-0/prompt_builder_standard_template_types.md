---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24723ba3a11512c3f3b8509955df2a0c8de269ce279c606812286867f51d48db
title: Prompt Template Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_standard_template_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_standard_template_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e7d7b1e210d65534cd58bc6e2ba6137d32ec9e03cd213f1597bc382e7f2851a
description: Learn about the prompt template types available in Prompt Builder.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Prompt Template Types

Learn about the prompt template types available in Prompt Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:27.77777777777778%">
        <col style="width:72.22222222222221%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150236e67">Prompt Template Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150236e70">What it Creates</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Campaign Brief </td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Content for a campaign brief including name, key message, audience description, and
              detailed campaign goals.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_a_campaign_brief.htm&amp;release=264.0.0&amp;type=5" title="Creates a draft of the campaign brief based on user-provided campaign details in the Agentforce panel. Use in conjunction with the Save Campaign Brief action.">Agent Action: Draft a Campaign Brief</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Case Summary</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Summary of a Case object including a Summary, Issue, and Resolution.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=service.work_summaries_case_prompt_template_customize.htm&amp;type=5&amp;language=en_US" target="_blank">Customize the Work Summaries for Case Prompt
                Template</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Contextual Service Replies</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Customize your context based Service Replies prompt templates for Live Chat and
              Messaging Sessions.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=service.service_replies_prompt_template_customize_context.htm&amp;language=en_US" target="_blank">Customize the Context Based Service Replies Prompt
                Templates.</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Contract Analysis</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Retrieves key information from contract documents to answer user questions or
              generate summaries of important clauses and sections.</p>
            <p style="margin-bottom:0;">See<a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_customize_prompt_template_for_contract_search.htm&amp;type=5&amp;language=en_US" target="_blank"> Customize Prompt Templates for Contract
                Search</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Common Services AI</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Content for any business purposes that requires context of current user object and
              its related fields. Used for enabling Einstein Summary component on the home page.
              For example, in Salesforce, users can create a prompt that summarises top leads and
              execute it through Einstein Summary directly at the homepage. This prompt template
              requires the EinsteinForSvcInovtAddOn add-on.</p>
            <p style="margin-bottom:0;">See<a href="https://help.salesforce.com/s/articleView?id=ind.einstein_summary_add_to_page.htm&amp;type=5&amp;language=en_US" target="_blank"> Add Einstein Summary to a page</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Course Offering Slack Canvas</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">The Slack canvas layout for a course offering record.</td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Donor Meeting Notes</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Formal and structured donor meeting note from raw notes or from a summary from
              the donor meeting.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fundraising_prepare_donor_meeting_notes.htm&amp;language=en_US" target="_blank">Agent Action: Prepare Donor Meeting
                Notes</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Extract Product
            Mentions</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Identifies and retrieves product-related details from unstructured conversations
              such as emails, slack messages, or call transcripts. This prompt template requires
              Revenue Cloud and Einstein or Agentforce for Sales add-on or the Einstein 1 Sales
              add-on.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.qocal_extract_product_mentions.htm&amp;type=5&amp;language=en_US" target="_blank">Configure Extract Product Mentions
                Template</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">External Learning Data </td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">A list of institutions that matches the user’s search criteria.</td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Field Generation</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Content for record fields in Lightning Experience. In Salesforce, users click a
              button to run this prompt and populate the field with output.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ai.prompt_builder_create_field_gen_prompt_template.htm&amp;release=264.0.0&amp;type=5" title="A Field Generation prompt template brings generative AI-assisted workflows to fields within Lightning record pages. Enable your users to populate a field with a summary or description created by an LLM to facilitate more productive conversations with your customers.">Create a Field Generation Prompt Template</a> and <a href="https://help.salesforce.com/s/articleView?id=ai.prompt_builder_templates_in_action_field_gen.htm&amp;release=264.0.0&amp;type=5" title="With generative AI-enabled fields, you can get real-time data from across your org without leaving a Lightning page. Generative AI-enabled fields use field generation prompt templates to provide dynamic summaries, descriptions, and more.">Field Generation Prompt Templates in Action</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Flex</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Content for any business purposes that other templates don’t cover. Flex prompt
              templates let you define your own resources.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ai.prompt_builder_create_flex_prompt_template.htm&amp;release=264.0.0&amp;type=5" title="For any use case that isn’t covered by the other template types, a flex prompt template type is your solution. Craft a flex prompt template that uses AI to generate content for your unique business cases.">Create a Flex Prompt Template</a> and
              <a href="https://help.salesforce.com/s/articleView?id=ai.prompt_builder_templates_in_action_flex.htm&amp;release=264.0.0&amp;type=5" title="Flex prompt templates are specific to your use cases, so call them wherever you need them in your org. Build custom UI or use REST API to call them with an invocable action.">Flex Prompt Templates in Action</a>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Grounded Service Replies</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Customize your grounded Service Replies prompt templates for Live Chat and
              Messaging Sessions.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=service.service_replies_prompt_template_customize_grounded.htm&amp;language=en_US" target="_blank">Customize the Grounded Service Replies Prompt Templates</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Generate case description</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Content for the case description, including key details discussed during the
              interaction to help support teams understand and resolve the issue. </p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_case_with_enhanced_data.htm&amp;release=264.0.0&amp;type=5" title="Creates a detailed support case with a structured summary, relevant conversation history, and a linked chat transcript when triggered from supported messaging channels. This context helps agents resolve issues efficiently and avoid repeated interactions."> Agent Action: Create Case with Enhanced Data</a> .</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Generate case subject</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">Content for the case subject line that summarizes the reported issue.</td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Institution Data </td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">A list of account IDs of institutions that match the user's search
            criteria.</td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Intent Retrieval</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">Content including the user's relevant conversation history and available filter
            options, to help the agent understand the user's intent.</td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Journey Decisioning Content</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">Content for the journey messages that are stored in a data extension for use in
            Journey Builder in Marketing Cloud Engagement.</td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Journey Decisioning Selection</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">Content is the subscribers that are sorted into their optimal journeys stored in
            a data extension for use in Journey Builder in Marketing Cloud Engagement.</td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Knowledge Answers</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Customize how Agentforce agents answer questions.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ai.prompt_builder_answer_questions_with_knowledge.htm&amp;release=264.0.0&amp;type=5" title="Enable agents to answer questions using the Answer Questions with Knowledge prompt template in Prompt Builder. Specify what information Einstein includes, or adjust the voice and tone so that answers fit your business needs.">Create a Knowledge Answers Prompt Template</a> and <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_answer_questions_with_knowledge.htm&amp;release=264.0.0&amp;type=5" title="Answers a question from a user based on information from relevant knowledge articles and uploaded files.">Agentforce Platform | Answer Questions with Knowledge</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Participant Notes</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Formal and structured client note from raw or bullet pointed meeting notes.</p>
            <p style="margin-bottom:0;">See
              <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_prog_case_mgmt_prepare_participant_notes.htm&amp;release=264.0.0&amp;type=5" title="Fixes spelling and grammatical errors, applies formatting and best practices from the provided template, and structures the information to highlight key points, decisions, and action items in the notes of a meeting with a participant or client.">Agent Action: Prepare Participant Notes</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 "> Participant Summary</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Summary of a participant based on the participant account, the number of days
              worth of data to include, and records related to the account.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_prog_case_mgmt_prepare_participant_summary.htm&amp;release=264.0.0&amp;type=5" title="Generates a summary about a participant by using the participant record and related records.">Agent
                Action: Prepare Participant Summary</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Research Profile Slack Canvas</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">The Slack canvas layout for a party philanthropic research profile
            record.</td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Record
            Prioritization</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Prioritized records based on user input or available data. Using agents, the
              record prioritization prompt templates are used by the Prioritize Opportunities
              standard agent action.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_prioritize_opportunities.htm&amp;release=264.0.0&amp;type=5" title="Identifies a rep’s top sales opportunities and ranks them in order of priority based on specific instructions provided by the user or available opportunity data. An explanation for each opportunity’s rank is also returned.">Sales | Prioritize Opportunities</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Record Research</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Summarized research results based on delivered prompt templates or user input. In
              Salesforce, users click a button on the Account Research component or ask a query of
              an agent to run this prompt and generate the output. Record research prompt templates
              use the Einstein Search Web Retriever to perform research.
            </p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_research_account.htm&amp;language=en_US" target="_blank">Sales | Research Account</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Record Summary</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Summarized record data for a comprehensive view of a record. Record summary
              prompt templates are used by the Summarize Record standard invocable action. Agents
              use the Summarize Record standard agent action.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_summarize_record.htm&amp;release=264.0.0&amp;type=5" title="Generates a summary of a record. The output depends on the record type and the prompt templates the user has access to.">Agentforce Platform | Summarize Record</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Sales Emails</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Personalized customer email based on record data.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ai.prompt_builder_create_sales_email_template.htm&amp;release=264.0.0&amp;type=5" title="Connect with customers using emails that leverage your customer relationship history and insights. To generate personalized, targeted emails at scale, design a sales email prompt template. Because you can reuse your template for different products and customers, getting an LLM to write your emails saves you time and makes email workflows easier.">Create a Sales Email Prompt Template</a> and
              <a href="https://help.salesforce.com/s/articleView?id=sales.einstein_sales_emails_draft.htm&amp;type=5&amp;language=en_US" target="_blank">Draft a Sales Email with Einstein Generative
                AI</a>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Sales Pitch Coaching</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">Feedback for sales reps based on their transcript from a sales pitch or role play
            session.</td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Search Learning Courses </td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">A list of recommendations based on record data in response to the user’s
            query.</td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Security Risk Analysis</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Next steps to remediate risks for instances where risks or threats are detected
              with Salesforce security posture data.</p>
            <p style="margin-bottom:0;">See<a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_classify_security_risk.htm&amp;release=264.0.0&amp;type=5" title="Identify and prioritize security risks and threats within Salesforce Security data. Provide clear and actionable remediation plans to guide admins on effectively responding to security issues."> Agent Action: Classify Security Risk</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Prompt Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e67 ">Work Summary</td>

          <td data-label="What it Creates" class="slds-cell-wrap" style="vertical-align:top;" headers="d150236e70 ">
            <p>Drafts a Summary, Issue, and Resolution in the Wrap Up component at the end of a
              Voice Call or Messaging Session. </p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=service.work_summaries_messaging_prompt_template.htm&amp;language=en_US" target="_blank">Customize the Summarize Messaging Session Prompt
                Template</a> and <a href="https://help.salesforce.com/s/articleView?id=service.work_summaries_voice_prompt_template.htm&amp;language=en_US" target="_blank"> Customize the Summarize Voice Call Prompt
                Template</a>.</p>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Prompt Builder Limits](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_limits.htm&release=264.0.0&type=5 "Learn the numerical limits of prompt templates.")