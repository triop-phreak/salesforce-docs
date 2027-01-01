---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7afae4945c5446e41520b0368aa8dbd19ae2a586ac5b690dfa9dbb2a2bc0eaf
title: Marketing | Create Section with Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_mc_create_section_with_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_mc_create_section_with_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f1c590b23f38585af4cc9c40c324e9b5f558a5d3b1505aaffbfa5261e52f5d6
description: Creates a section in an email or landing page for campaigns and initiatives. Users can specify the number of columns in the section and the components to be included in each column, such as Heading, Paragraph, or Button. Users can also ask the agent to create content for the components in the section.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Marketing | Create Section with Content

Creates a section in an email or landing page for campaigns and initiatives. Users can specify the number of columns in the section and the components to be included in each column, such as Heading, Paragraph, or Button. Users can also ask the agent to create content for the components in the section.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Marketing Cloud Next Growth or Advanced Edition, or the Einstein for Sales, Einstein for Service, or Einstein Platform add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d112444e64">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112444e67">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d112444e64 d112444e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CreateOrRefineSectionWithContent</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_einstein.htm&amp;type=5&amp;language=en_US" target="_blank">Enable AI Features in Marketing Cloud</a></td></tr></tbody></table>

## Create Section with Content and Prompt Templates

This action calls an internal invocable action, which uses internal-only prompt templates to create and revise sections with content in landing pages and emails in the content builder.

## Guidelines and Considerations

- The Create Section with Content action can create only one section at a time.
- This action can create a section with content for an email or landing page, but it can’t remove a section or a component within a section from the canvas.
- If a brand is selected for a piece of content, the tone of the generated text in the section matches the tone in the brand—for example, professional, casual, or urgent. You can select a different tone to revise the text.
- When you use Agentforce to create a campaign, it uses the key message and target audience of the campaign’s associated brief to ground its text generation. You can use Agentforce to revise the text based on a different key message or target audience.