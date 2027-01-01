---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a663b48fc81aaf40c0f958c948a657a1c5c607300c778afdf729727f8ca0e30a
title: Considerations for Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 432a46ad80faea8a6855c62a03b0040610b19da81aeb8c9bc8308d146228d0d3
description: When using Setup with Agentforce, keep these supported functionality, usage, limitations, and other considerations in mind.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Considerations for Setup with Agentforce

When using Setup with Agentforce, keep these supported functionality, usage, limitations, and other considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

## General

- To use Setup with Agentforce, you must delete any agents created with the [Agent for Setup tile](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/setup_agent_original.pdf) or Enhanced Agent For Setup (Pilot) tile.
- Only objects that are available in Object Manager and searchable can be referenced in conversations and retrieved in responses. To make a custom object searchable, admins must enable the Allow Search attribute in Object Manager when creating or editing a custom object. Any custom objects created via Agentforce are searchable by default.
- Components generated in the canvas, such as list views, record pages, and metadata previews, don’t automatically update to reflect changes in other tabs. For example, you have a list view of users that shows each user’s name and email address. If you open one of the user records in another tab and update the email address, the list view still shows the original email address. To refresh your list view with the updated information, click ![Refresh icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/refesh.png) to refresh.
- For more accurate results, use specific and deterministic language in your requests. For example, instead of “Show details of John,” use “Show user details of John Smith” or “Show phone number field of user John Smith.”
- Changes you make via the Setup agent are tracked in the Setup Audit Trail.
- Agentforce respects only standard Salesforce Lightning Design System (SLDS) 2 branding and themes in Setup, not custom SLDS 2 themes. If you have a standard SLDS 2 theme enabled in your org, then the new Setup Home and the rest of Setup reflect that theme, except for dark mode. Dark mode isn’t supported. If you’re using an SLDS 1 theme, enabling Setup with Agentforce doesn’t activate SLDS 2 for your org. Agentforce respects your SLDS 1 styling in Setup. For more information, see [Salesforce Cosmos Theme and SLDS 2 Availability](https://help.salesforce.com/s/articleView?id=xcloud.customize_ui_enhancedlex.htm&release=264.0.0&type=5 "Salesforce Cosmos is the first theme available in Salesforce Lightning Design System 2 (SLDS 2). Salesforce Cosmos was released as beta in Winter ’25 with the temporary name Enhanced Lightning User Interface (UI). It's a new design that makes Salesforce simpler to use with circular patterns, easy-to-understand icons, new colors, and better typography. Salesforce Cosmos is the default theme of Salesforce Lightning Design System 2.") and [Personalize Your Org with Themes and Branding](https://help.salesforce.com/s/articleView?id=xcloud.brand_your_org_in_lightning_experience.htm&release=264.0.0&type=5 "A theme is a collection of visual styles that defines the look and feel of a user interface, and it sets the tone for your users’ Salesforce experience. You can choose one of the built-in Salesforce themes, or create your own custom theme that reflects your brand with just a few clicks.") in Salesforce Help.

## Navigation

- Each conversation tab has a unique chat session ID embedded in the browser URL. If you click between conversation tabs, you can see the chat IDs change in the browser URL. When a conversation with the agent is in progress, right-clicking the browser tab and selecting **Duplicate** to copy the conversation session into a new browser tab links both tabs to the same conversation chat ID. This means that the second browser tab is aware of questions or prompts from the original active conversation tab, and vice versa. However, the message history isn’t shared between the browser tabs, so updates made in one tab don’t appear in the other. Copying a conversation browser tab link and pasting it into a new browser tab doesn't maintain the connection between the conversation sessions.
- When working in Setup with agent tabs open, if you open Lightning Experience via the App Launcher and then navigate back to Setup, it opens in the default state with only the Home and Object Manager tabs present. Previous Setup agent chat sessions and tabs are lost. To avoid this, open Lightning Experience in a new browser tab and keep Setup open in the original tab.

## Records

- To add fields to a displayed record, request the additional field information in the chat. The record then updates to include them.
- If a record contains many fields, scroll within the form to view all the field information without leaving the page.
- When a request matches multiple records, the agent shows a list of possible matches. The specific record details or form appear only after you select and confirm a record.

## List Views

Setup with Agentforce uses list views to show records for users, flows, and other Setup-related objects. For example, if you ask to see users that have a specific permission assigned, then Agentforce provides those users in a list view with columns that include the relevant record fields.

List views in Agentforce-enabled Setup have some differences from list views in other areas of Salesforce. Keep these considerations and limitations in mind.

- A list view can contain up to 15 columns.
- To refine or filter a generated list view in the conversation, enter a prompt with your requirements.
- List views don’t support actions and views like sort by multiple columns, charts, and alternative displays.
- You can navigate directly to a user record from a list view. To navigate to a specific record for any other supported object, enter a prompt with your request.
- Not all objects support search within a list view.
- Inline edit isn’t supported.
- Bulk actions are available only for the User object.

## Language and Locale Support

Setup with Agentforce supports these languages and locales.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.27272727272727%">
          <col style="width:54.54545454545454%">
          <col style="width:18.181818181818183%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195389e209">Language</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195389e212">Locale</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195389e215">Code</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d195389e209 ">English</td>

            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">English (Australia)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 ">
              <code>en_AU</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">English (United Kingdom)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 ">
              <code>en_UK</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">English (United States)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 ">
              <code>en_US</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e209 ">Catalan (Beta)</td>

            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">None</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 "><code>ca</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e209 ">Danish (Beta)</td>

            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">None</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 "><code>da</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e209 ">Dutch (Beta)</td>

            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">None</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 "><code>nl</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e209 ">Finnish (Beta)</td>

            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">None</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 "><code>fi</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d195389e209 ">French (Beta)</td>

            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">French (Canada)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 ">
              <code>fr_CA</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">French (France)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 ">
              <code>fr_FR</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e209 ">German (Beta)</td>

            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">German (Germany)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 ">
              <code>de_DE</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e209 ">Italian (Beta)</td>

            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">Italian (Italy)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 ">
              <code>it_IT</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e209 ">Japanese (Beta)</td>

            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">Japanese (Japan)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 ">
              <code>ja_JA</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e209 ">Norwegian (Beta)</td>

            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">None</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 "><code>no</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d195389e209 ">Portuguese (Beta)</td>

            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">Portuguese (Brazil)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 ">
              <code>pt_BR</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">Portuguese (Portugal)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 ">
              <code>pt_PR</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d195389e209 ">Spanish (Beta)</td>

            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">Spanish (Spain)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 ">
              <code>es_ES</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">Spanish (Mexico)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 ">
              <code>es_MX</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e209 ">Swedish (Beta)</td>

            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e212 ">None</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d195389e215 "><code>sv</code></td>

          </tr>

        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note If you talk with the agent in a language that doesn't match the language on your user profile, the language the agent uses in responses can be inconsistent.

## Large Language Model Support

Setup with Agentforce supports only the Salesforce Default model option. Choosing or switching to a different Agentforce model prevents enablement or causes the feature to be disabled.

## Einstein Trust Layer Service Support

Setup with Agentforce supports the Trust Layer services provided on the Salesforce generative AI platform, as described in [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&language=en_US).