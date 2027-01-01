---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01d2a8dd91b7cca3062dea54a19972d5b371571ed2d756af58dfc9a0e4b229f7
title: Create a Workspace and Generate Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_ac_create_workspace.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_create_workspace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ba551cff44a6a875772344973708b3f4d1e00320840efa102e376d8a6687ef7
description: Create an agentic content workspace, add grounding, and generate personalized content for email and messaging channels, tailored to your requirements and audience.
products:
  - Marketing
release: "264"
---
# Create a Workspace and Generate Content

Create an agentic content workspace, add grounding, and generate personalized content for email and messaging channels, tailored to your requirements and audience.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87539e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87539e47 ">To create or edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87539e47 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87539e47 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87539e47 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">a CMS workspace contributor role
                of content admin or content manager</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you create a workspace, prepare your brand, brief, and assets. See [Before You Generate Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_prepare_grounding.htm&release=264.0.0&type=5 "For the best results, create your brand, marketing briefs, images, and other assets before generating content. Use these resources to ground your content and make sure that your content follows corporate standards and aligns with campaign goals.").

To use merge fields and personalization, make sure that your data sources are configured. See [Content Personalization](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_setup.htm&release=264.0.0&type=5).

1. In the Marketing app, go to the **Agentic Content** tab.
2. Click **Create a New Workspace**.
3. Enter a workspace name and select a default language.
    
    You can also select an optional Data 360 data space that this workspace uses for audience and personalization data. You can't change the data space after it's saved.
4. Add a brief and a brand to ground your content creation.
5. Add image assets (up to 10 MB per image) that you want to include in the message content, such as a corporate logo or product photos.
6. Click the + icon to add or upload other supporting documents that you want to use for grounding.
7. Enter a text prompt that describes the content that you want to generate. For the best results, be specific about the channel, audience, and campaign goals. See [Tips for Writing Effective Prompts for Agentic Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_tips_examples.htm&release=264.0.0&type=5 "The quality of your prompt directly affects the quality of generated agentic content. Vague or incomplete inputs can lead to generic content that requires more manual refinement. Enter prompts that include specific information about your campaign and clearly describe the content you want.").
8. In the prompt window, click the Send Prompt icon.
    
    The agent evaluates all of your provided grounding information and generates your content. If your grounding information or prompt specifies to use personalized content or to add merge fields, the agent automatically adds them.

Next, refine content with AI or edit it manually. See [Refine Agentic Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_refine.htm&release=264.0.0&type=5 "In the prompt window, ask to refine generated content for email and messaging channels, including headlines, subject lines, tone, images, and other elements.") and [Edit Content Manually](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_edit_manual.htm&release=264.0.0&type=5 "Edit generated content for email and messaging channels directly for precise messaging and design control, including HTML, CSS, and image updates. Select an element in the canvas, such as text, an image, or a button, to reveal editing tools available for that element.").

You can share an agentic content workspace with teammates and assign roles for access. See [Collaborate on Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_collaboration.htm&release=264.0.0&type=5 "Work together with your team in real time. Share workspaces with team members, see who else is viewing or editing a workspace, and comment on content to gather feedback before you publish.")

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_tip.png)

Tip To view conversation history, click the View History icon. You can view your prompt and the reasoning used to generate content as well as the details of your campaign requirements. You can also view and complete suggested next actions.

#### See Also

- [Set Up Agentic Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_setup.htm&release=264.0.0&type=5 "Before marketers can generate and refine agentic content and images, prepare your org. Confirm prerequisites and permissions, turn on required channels, configure personalization, and set up the channels you want to create agentic content for.")
- [Collaborate on Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_collaboration.htm&release=264.0.0&type=5 "Work together with your team in real time. Share workspaces with team members, see who else is viewing or editing a workspace, and comment on content to gather feedback before you publish.")
- [AI Usage Limits for Agentic Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_setup.htm&release=264.0.0&type=5 "Before marketers can generate and refine agentic content and images, prepare your org. Confirm prerequisites and permissions, turn on required channels, configure personalization, and set up the channels you want to create agentic content for.")