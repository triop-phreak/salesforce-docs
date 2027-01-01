---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5427504196ad50a9c36942bc5a8046683c0e56c3fe89b3342a2b1c4979c183fa
title: Add Concierge Chat to an Experience Cloud Record Detail Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/add_concierge_chat_to_record_detail_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.add_concierge_chat_to_record_detail_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 153dcb1a120aa26c1ab0d064d8a44dbab11f56f0dd83515e6c057f8d83e92eb0
description: Place the Concierge Chat component on an Experience Cloud site record detail page so your users can interact with the Self-Service agent while viewing record information. The two-column arrangement is a recommended layout in Experience Builder, not a shipped layout feature.
products:
  - Experiences
release: "264"
---
# Add Concierge Chat to an Experience Cloud Record Detail Page

Place the Concierge Chat component on an Experience Cloud site record detail page so your users can interact with the Self-Service agent while viewing record information. The two-column arrangement is a recommended layout in Experience Builder, not a shipped layout feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise and Unlimited editions for an additional cost. To purchase, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura Experience Cloud sites that use Build Your Own Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: LWR Experience Cloud sites that use Build Your Own Template</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103645e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103645e66 ">To Configure Experience Builder Components</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103645e66 ">Manage Experience Cloud</td>

          </tr>
        </tbody>
      </table>

The configuration is manual and differs slightly between Aura and Lightning Web Runtime (LWR) sites.

For Aura sites, the Record Detail page is a shared object page variation. Changes you make to the generic Record Detail page apply to any record whose object doesn't have a specific page variation. For example, if you create a specific detail page only for Account, Product records fall back to the generic Record Detail page.

1. In Experience Builder, go to the **Record Detail** page.
2. Change the full-width layout to a two-column layout.
3. Move the **Record Banner** to the **Content Header**.
4. Keep the **Record Information Tabs** component in the left column, and configure the tab types that you want, for example, **Record Details** and **Related Records**.
5. Remove any elements that you don't need to free up space for the chat component.
6. From the Components panel, under **Support**, drag the **Concierge Chat** component into the Sidebar area of the empty column.
7. Position the component in the left or right column.
8. Publish your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Resizable layouts aren't available as a self-service option. To resize the chat component, apply custom styling in your Experience Cloud site.