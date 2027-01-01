---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ceffba0eacadbb99bc498a084e428c348fe0e640c654e21068b3980cf0dc9e5c
title: Display Multiple Object Fields in a Provider Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_management_provider_card_customize_repeater_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_card_customize_repeater_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94ccb2ecb6bb5604a44269106784d3777682397fe9a9c3af7e12424c51755ee7
description: A repeater displays individual field details of a node object in the same element in the form of a pill or a text block. For example, configure multiple fields of the Healthcare Provider Specialty, such as Specialty Name, Specialty Role, Effective From, Effective To, and so on.
products:
  - Life Sciences
release: "264"
---
# Display Multiple Object Fields in a Provider Card

A repeater displays individual field details of a node object in the same element in the form of a pill or a text block. For example, configure multiple fields of the Healthcare Provider Specialty, such as Specialty Name, Specialty Role, Effective From, Effective To, and so on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d192528e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d192528e68 ">To add repeaters to a provider card:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d192528e68 ">Life Science Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

## Configure Repeaters By Using Pills

Display multiple record details by using repeaters of type Pill.

1. From Setup, in the Quick Find box, find and select **Actionable Relationship Center**.
2. Edit the provider card template, and click **Switch to Card**
3. Create a section, and enter a name for the section.
4. Create an element, and select **Repeater** as the element type.
5. Select the source object, for example, the Healthcare Provider Specialty object.
6. For the display type, select **Pill**.
7. Add the fields to include in a pill.
    1. Click **Add Field**, and then select a source field.
        
        For example, select the Specialty Name field
    2. Select a separator.
    3. Continue adding the fields that you want to include.
        
        For example, select the Specialty Role field.
8. Save your changes.

![A provider card section created with a Pill repeater type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/provider_card_repeater_pill.png)

## Configure Repeaters By Using Text

Render multiple records in a text block by configuring repeaters of type Text.

1. From Setup, in the Quick Find box, find and select **Actionable Relationship Center**.
2. Edit the provider card template, and click **Switch to Card**
3. Create a section, and enter a name for the section.
4. Create an element, and select **Repeater** as the element type.
5. Select the source object, for example, the Healthcare Provider Specialty object.
6. For the display type, select **Text**.
7. Add the fields to include in a text.
    1. Click **Add Field**, and then select a source field.
        
        For example, select the Specialty Name field
    2. Select a separator.
    3. Continue adding the fields that you want to include.
        
        For example, select the Specialty Role field.
8. Save your changes.

![A provider card section created with a Text repeater type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/provider_card_repeater_text.png)