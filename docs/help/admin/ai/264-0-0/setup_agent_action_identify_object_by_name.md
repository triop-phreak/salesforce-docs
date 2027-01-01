---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b6bc184f96378658a459800345c9e8472572078229eabebdf685c595684d15e
title: Setup | Identify Object By Name (Object Management)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/setup_agent_action_identify_object_by_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.setup_agent_action_identify_object_by_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9aa50f885d470150a97c831a1875214368d436338ec1763c33aa7fb63ff6ed28
description: Admins can use this action under Object Management to interpret user input and determine which object the user is referring to. It returns a list of all matching objects available under Object Manager.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Setup | Identify Object By Name (Object Management)

Admins can use this action under Object Management to interpret user input and determine which object the user is referring to. It returns a list of all matching objects available under Object Manager.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d34742e77">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34742e80">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d34742e77 d34742e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
                Actions</a>.</td>

          </tr>
        </tbody>
      </table>

## Action Details

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note This action is no longer being updated. We recommend that you use Setup with Agentforce, which can help with many more administrative tasks and is automatically updated with new functionality. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">IdentifyObjectByName</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Considerations

- Renamed objects are supported. For example, if the Account is renamed to Hospital.
- Multiple objects can be identified in a single query.
- Object synonyms are supported for common standard objects. For example, if a user’s request includes the word “deal”, the action can determine that the user is referring to an opportunity. Customization of synonyms isn’t supported.