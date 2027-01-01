---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0cff88a17623c9528f9c120d710c878a2dd7c7092c08d8eeabfe78093a7cc71
title: Manage Actions and Inputs in the Resources Panel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_prompt_builder_resources_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_prompt_builder_resources_panel.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdcfcd56d384fe3a8d1f8642b7372e52dc01a2f1836639d7211dbed1e79b23ec
description: Prompt Builder introduces an enhanced Resources panel that simplifies how you manage actions and inputs. Add new actions and configure existing ones, such as flows, Apex, and retrievers, directly in Prompt Builder.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Manage Actions and Inputs in the Resources Panel

Prompt Builder introduces an enhanced Resources panel that simplifies how you manage actions and inputs. Add new actions and configure existing ones, such as flows, Apex, and retrievers, directly in Prompt Builder.

Use the Resources panel to update existing actions and view detailed metadata, including the action description, API name, and associated inputs. This update gives you a more streamlined way to ground prompts in Salesforce data and improve AI response accuracy.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with an Einstein for Sales, Einstein for Platform, or Einstein for Service add-on.

**When:** This feature is available starting the week of February 20, 2026.

**How:** View action details in the Resources panel, including metadata, description, and required or optional inputs. To edit a prompt template: In Template Settings, click the Resources tab, select the type, then select the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">
            <div style="text-align:left;"><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_260_prompt_builder_template_settings.png" alt="Prompt Builder Template Settings Menu"></div>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <div style="text-align:left;"><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_260_prompt_builder_template_settings_resources.png" alt="Prompt Builder Template Settings Menu in the Resources tab."></div>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <div style="text-align:left;"><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_260_prompt_builder_action_descriptors.png" alt="Prompt Builder Template Settings menu showing the Descriptor section for a Retriever."></div>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [_Salesforce Help_: Configure an Action in a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_configure_action.htm&language=en_US)