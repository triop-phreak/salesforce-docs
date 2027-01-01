---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7473ad2a711bbffdaa45731ac0a88a2fbd6fc107361705658d150232d7b8ecf
title: Dynamic Interactions Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/dynamic_interactions_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.dynamic_interactions_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cdb406a8c6feb28752a28579689603ae19cee40b31b361dc1e07710b5778ceb
description: Keep these considerations in mind when working with Dynamic Interactions.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Dynamic Interactions Considerations

Keep these considerations in mind when working with Dynamic Interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

- Informational components within target components are ignored when the target component’s properties are shown in the Event property editor.
- If you switch page templates for a page that contains Dynamic Interactions, the available template list shows only templates that support Dynamic Interactions.
- Aura components re-render when an interaction targeting them is triggered.
- Autocomplete doesn’t work when entering an expression in the rich text editor.
- After a component’s event metadata is used on a Lightning page or released as part of a managed package, certain breaking changes aren’t allowed, such as removing the event, renaming a property, or changing a property type.