---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2243eb13e48afb998138385a9d9cbc0430e9500ab534a9f2174de6f5a07942b4
title: Customize Next Best Customer Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_next_best_customer_configure_card_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_customer_configure_card_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 214fe56b4374b1ceba6c93a6bfb879ac71779879fea0f40fe474818f0e93c915
description: Customize the record details you want to show on the next best customer card by defining the relationships between account-related objects using an actionable relationship center (ARC) graph.
products:
  - Life Sciences
release: "264"
---
# Customize Next Best Customer Card

Customize the record details you want to show on the next best customer card by defining the relationships between account-related objects using an actionable relationship center (ARC) graph.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d239095e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239095e68 ">To configure a next best customer card:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239095e68 ">Life Science Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Actionable Relationship Center**.
2. Create a relationship graph.
    1. Click **New Relationship Graph**.
    2. Create a graph from scratch or select the NBC Card template, and then click **Create Graph**.
    3. In the properties pane, enter a unique label for the graph.
        
        The API name is automatically populated.
    4. Add or modify source objects in the graph view, if required.
    5. For Graph Type, ensure that **Card View** is selected.
3. Configure the card layout.
    1. From the top left corner of the page, select **Switch to Card**.
        
        If you're creating the graph using the NBC card template, a default section with three preconfigured elements appears. You can customize these elements and apply visibility conditions as needed.
    2. To display additional information on the Next Best Customer card, create a section and enter a section display text.
    3. To display record details in the section, click **Add Element**.
        
        You can add up to three elements in a section.
    4. To control the space an element occupies in a row, use the Column Span field.
        
        Each row in a section is divided into 12 columns. If the column span is set to 12, the element occupies the entire row. If the combined column span of multiple elements equals 12, those elements appear in the same row.
    5. Select the alignment for item group elements. You can align item groups vertically or horizontally.
    6. Use the Item Alignment field to control how items in an element are aligned relative to other elements in the same row. For example, selecting **Top** aligns the element to the top of the row when displayed alongside other elements.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Item alignment can’t be previewed in the card builder.
    7. Customize the font size and choose whether you want to apply bold style for each item in an element.
4. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

Distance information is included in the NBC Card template by default but it can’t be previewed in the card view. If you’re creating the graph from scratch, you can’t add distance information to the Next Best Customer card.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note In addition to these customizations, you can also apply all other customizations described in [Customizing a Provider Card](https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_card_customization.htm&type=5&language=en_US) because the next best customer card and provider card use the same card customization framework. Consequently, you can apply the configurations explained in this topic to Provider Card.