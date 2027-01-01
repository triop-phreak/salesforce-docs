---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad93bf21688aa964fe05c25b168cbf6d736fbe8c69bb6e97cc82ac6d439f7913
title: Agentforce Voice Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_voice_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd83bb1c22239e825ca50c9dcb48dc09f23d7d44f708d054dd3459fdaa8ba99d
description: When creating, testing, and managing voice-enabled agents consider the supported languages, usage and other limits.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Voice Considerations

When creating, testing, and managing voice-enabled agents consider the supported languages, usage and other limits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions, and <a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US" target="_blank">Salesforce Voice add-ons</a>.</td></tr></tbody></table>

## Language Support for Voice

Persona for voice-enabled agents is available in several global languages. Languages in beta can have some inconsistencies when retrieving information, so plan to test your agent and review its responses carefully before deploying to production.

Agentforce Voice agents are monolingual. Each voice agent can only listen and respond in its configured default language in the Language Settings page. The default language also determines the language shown under Voice Settings. Verify that the agent's default language settings match the supported personas in Voice Settings when configuring your agent.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Languages that are currently in Beta are only available in the new Agentforce Builder.

Even if you add languages to the Allowed Languages setting, a voice agent only operates in the Default Language. The Allowed Languages setting applies to text-based agents only.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note When callers spell out IDs or codes, voice transcription may turn the letter O into the digit 0. Add instructions to your agent to handle this, and test flows that collect IDs or codes. For sample instructions, see the example instructions section below the language table.

Review [Agentforce Language Support](https://help.salesforce.com/s/articleView?id=ai.agent_language_support.htm&release=264.0.0&type=5 "Learn about supported languages, multi-language setup, and agent testing with Agentforce Builder.") to learn about how language settings apply to agents in general.

![Two screenshots: one showing the language settings page and the other showing the voice settings page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/voice_lang_settings.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:42.857142857142854%">
          <col style="width:28.57142857142857%">
          <col style="width:28.57142857142857%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40818e101">Language</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40818e104">Code</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40818e107">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Arabic (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>ar</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Bulgarian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>bg</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d40818e101 ">Chinese - Mandarin (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>zh_CN</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>zh_TW </code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Croatian (Beta) </td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>hr</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Czech (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>cs</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Danish</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>da</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Dutch</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>nl_NL</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d40818e101 ">English</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 ">
              <code>en_AU</code>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Supports all available voice settings</td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 ">
              <code>en_GB</code>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Supports all available voice settings</td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 ">
              <code>en_US</code>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Supports all available voice settings</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Finnish</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>fi</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d40818e101 ">French</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 ">
              <code>fr_CA</code>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for pronunciation dictionary settings</td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 ">
              <code>fr_FR</code>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for pronunciation dictionary settings</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">German</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>de_DE</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for pronunciation dictionary settings</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Greek (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>el</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Hindi (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>hi</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for pronunciation dictionary settings</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Hungarian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>hu</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Indonesian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 ">id</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Italian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>it</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for pronunciation dictionary settings</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Japanese</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>ja</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Pronunciation dictionaries, including Kana pronunciation dictionaries, aren't
              supported. On the Voice Settings page, the Play button for sampling a voice is
              disabled, but the Agentforce Builder Voice mode preview still works.</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Korean (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>ko</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Malay (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>ms</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Norwegian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>no</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Polish (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>pl</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Portuguese</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>pt_BR</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for pronunciation dictionary settings</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Portuguese (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>pt_PT</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for pronunciation dictionary settings</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Romanian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>ro</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Slovak (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>sk</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d40818e101 ">Spanish</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>es_MX</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for pronunciation dictionary settings</td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>es_ES</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for pronunciation dictionary settings</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Swedish</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>sv</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Tagalog (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>tl</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Turkish (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>tr</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e101 ">Ukrainian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e104 "><code>uk</code></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e107 ">Limited support for advanced voice settings such as pronunciation dictionary.
              Not fully tested for quality and performance can vary. </td>

          </tr>
        </tbody>
      </table>

## Example Instructions for Spelled IDs and Codes

When callers spell out an ID or code, the transcript can write the letter O as the digit 0. Add instructions to your agent to correct the values it builds, and keep the values that really contain a zero. The table breaks an example set of instructions into separate pieces. Each row names a goal and gives sample wording. The example assumes an agent that collects a user ID and a reservation number. Change the ID formats, sample values, and spoken words to match your agent and the language it uses.

 
| Goal | Sample Instruction |
| --- | --- |
| Set the scope | `In this language the speech transcript can write a spelled letter O as the digit 0 (for example DEM0 for DEMO). Apply these rules only when you build an ID to send to an agent action, and never change values returned by agent actions.` |
| Let the caller have the final say | `Caller confirmation always wins and overrides every other rule: if the caller has said that a character is the number zero or the letter O, use exactly what they confirmed.` |
| Describe the ID format | `A user ID has the form firstname_lastname_NNNN: two parts of letters only, then exactly four digits, joined by underscores, all lowercase (demo_example_7557, sample_test_7075).` |
| Fix zeros where only letters belong | `In the two name parts, every 0 is the letter o (dem0 -> demo, hyp0 -> hypo, 0mega -> omega).` |
| Keep zeros where digits belong | `In the four-digit part, keep every digit exactly as heard; a 0 there is a real zero (7075 stays 7075).` |
| Handle spoken symbols and numbers | `The caller may say the underscore and digits as words in their language (understreck, understrek, understregning, alaviiva, liggend streepje, podkreślnik; noll, null, nul, nolla, zero). Write them as _ and digits.` |
| Don't guess | `If the result does not fit the form, do not guess. Read back what you have and ask the caller to spell the missing part again.` |
| Leave mixed IDs alone | `Reservation numbers are 6 letters and digits (ZXQ4E0, H8Q05Z, M20QZO). Zeros next to letters are real in reservation numbers. Never change 0 to O or O to 0 in a reservation number by rule.` |
| Confirm one character at a time | `If a reservation number you heard contains an O or a 0, read it back one character at a time, saying "the letter O" or "the number zero" in the caller's language for each, and use exactly what the caller confirms.` |
| Copy action values exactly | `Copy every value returned by an agent action exactly: flight numbers, payment IDs, reservation numbers, dates, amounts.` |
| Read back the corrected value | `When you read an ID back, read the corrected value, not the raw transcript; say the letter O as the letter and the digit 0 as the number word.` |
| Ask instead of coaching | `Never ask the caller to say the letter O as zero, and never give spelling examples built from a misheard ID. If a character is unclear, ask: "is that the letter O or the number zero?"` |

## Billable Usage Types

Agentforce can consume flex credits either through voice action usage types or voice minutes.

If your org has both Agentforce Voice Actions and Agentforce Voice Minutes enabled, Voice Minutes take precedence for billing. When Agentforce Voice Minutes are available, Salesforce meters Agentforce Voice Minutes only and doesn't apply Voice Actions usage types to the same activity.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40818e750">Billing Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40818e753">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e750 ">Standard Voice Action</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e753 ">
              <p>Usage is determined by the number of standard actions executed by the agent in a voice
                conversation.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Use of some standard agent actions require that a subscription has been purchased for
                    each user that accesses these actions, such as a subscription to Agentforce for Sales
                    Add-on or Agentforce for Service Add-on. To determine which subscription is required for
                    such standard actions, see Standard Action Reference at <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Standard Action Reference</u></a>. While this
                    requirement is not technically enforced yet, users who don’t have the required add-on
                    license will lose access to such actions for which they don’t have a license when the
                    requirement is enforced.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e750 ">Custom Voice Action</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e753 ">
              <p>Usage is determined by the number of custom
                actions called by the agent in a voice conversation. </p>
              <p dir="ltr">Custom actions are actions
                that are created by you or which result from your modification of a standard action. To
                learn more about what customer created actions are, see <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Create a Custom Agent Action</u></a>. To learn more
                about how standard actions become custom actions, see <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_edit_reference.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Editing Standard Agent Action Reference
                    Actions</u></a>.</p>
              <p style="margin-bottom:0;">Async calls to Salesforce AI in custom action implementation
                may incur additional charges.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e750 ">Agentforce Voice Minutes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40818e753 ">
              <p>Usage is determined by the duration of the
                voice call between an end user and Agentforce Voice. Usage is rounded up to the next full
                minute, meaning any fraction of a minute is treated as a full minute. </p>
              <p>For example, </p>
              <ul>
                <li>A call of 60 seconds is billed as 1 minute. </li>

                <li>A call of 61 seconds is billed as 2 minutes.</li>

              </ul>
              <p style="margin-bottom:0;">If your org has both Agentforce Voice Actions and Agentforce Voice Minutes enabled,
                Voice Minutes take precedence for billing. When Agentforce Voice Minutes are available in
                your org, only Agentforce Voice Minutes are metered, and Voice Actions usage types are not
                applied to the same activity. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Usage Limits

- Service Continuity and Failover Strategy: To maintain service continuity, Agentforce Voice typically processes data within the Salesforce trust boundary by deploying Deepgram’s speech-to-text and ElevenLabs's and Kotoba text-to-speech models locally. If regional or availability-based rate limits are reached, the system fails over to the provider’s external infrastructure under a zero-data-retention policy.
- Concurrent Call Capacity and Routing: The default limit is 500 concurrent calls per org. To increase this limit, contact Salesforce Customer Support.
- Voice Call Record Generation: If you aren’t a Salesforce Voice with Telephony Providers customer, Salesforce creates a voice call record for the customer-agent conversation, but not for the customer-rep conversation. If you don’t set up Salesforce Voice with Telephony Providers, you can’t create a voice call record for the customer-rep conversation.
- SIP channel Activation Latency: If you deactivate and then reactivate a SIP Voice messaging channel, it can take up to 10 minutes before the change takes effect. During this delay, calls can be routed to a service rep, depending on how you configure the inbound call routing.

## Sandbox Storage Limits

Sandbox environments have a 200-MB storage limit and call recordings can quickly reach this limit. When the storage limit is reached, the Omni-Channel stops working, blocking any further testing of Agentforce Voice until sufficient space is cleared.

To avoid storage issues, we recommend turning off call recording in sandbox environments. To turn off call recording, go to Setup, search for Agentforce Voice, and then turn off the Record Voice Calls with Agents option on the Agentforce Voice setup page.

If you run into storage limit issues, to reduce or clear the storage, use the bulk delete option to remove recording files. Removing recording files doesn’t always remove associated transcripts. See [Delete Voice Call Customer Data](https://help.salesforce.com/s/articleView?id=service.voice_delete_data.htm&type=5&language=en_US) and the bulk delete section in [Work With Large Data Sets](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_data_bulk.htm).

To test Agentforce Voice in an environment similar to production, we recommend a full or Partial Copy sandbox with larger storage.

## Related Voice Calls

When a call is transferred to Agentforce Voice, the linkage between the original and transferred VoiceCall records requires the original caller's phone number to be preserved as the caller ID. If a different caller ID is presented during the transfer, Salesforce can’t link the VoiceCall records for the related call legs. For example, if you specify a Caller ID number in the Transfer to Phone block of an Amazon Connect flow, the transferred leg arrives in Salesforce with the AWS Connect number as the caller identity instead of the original caller's phone number. Because call linking relies on matching the original caller's number across both legs of the call, this mismatch prevents Salesforce from associating the source VoiceCall record with the Agentforce VoiceCall record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Using an invalid outbound call ID can cause telephony providers in some regions to flag the call as spam or block the call.