---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 592aa908c3cdad645109f8ced19b80f7b3f47a7517ef9f9a394ae2f9f810a13a
title: Rules for Object Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_sync_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_sync_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20af1587b89b1f32d58e11176016a52804196ff336a8077a513793e098e0e746
description: The sequence in which the configurations are considered depends on how the configurations are mapped with users, roles, and profiles.
products:
  - Consumer Goods
release: "264"
---
# Rules for Object Mapping

The sequence in which the configurations are considered depends on how the configurations are mapped with users, roles, and profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Mappings are considered in this sequence:

- Mapping for a user overrides other mappings that the user is eligible for.
- Mapping for roles overrides profile mappings but not a direct user mapping.
- Mapping for a profile doesn’t override previous mappings.

For hierarchical mappings, the parent profile is also determined in this sequence.