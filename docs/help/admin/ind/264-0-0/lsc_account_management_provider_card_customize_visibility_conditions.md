---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5f7f97e35241f5713e5270276d23846cdad14ea306f6ebbbaea802e44fee489
title: Set the Visibility Conditions for Provider Card Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_management_provider_card_customize_visibility_conditions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_card_customize_visibility_conditions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed048937e82061581a7d53265802f23610ceaafc132260100b084f69bb62d58a
description: Configure the provider card by using visibility conditions for sections and elements. Show boolean records by configuring the visibility of text items and field items.
products:
  - Life Sciences
release: "264"
---
# Set the Visibility Conditions for Provider Card Components

Configure the provider card by using visibility conditions for sections and elements. Show boolean records by configuring the visibility of text items and field items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61767e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61767e68 ">To use pill groups in the card builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61767e68 ">Life Science Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

## Add Visibility Conditions for Sections and Elements

1. From Setup, in the Quick Find box, find and select **Actionable Relationship Center**.
2. Edit the provider card template, and click **Switch to Card**
3. Add a visibility condition for a section.
    
    For example, display a section named Account Details only when the account name is valid.
    
    1. Click **Add Section**, and enter a section label.
        
        For example, enter Details.
    2. On the Visibility Conditions tab, click **Add Condition**.
    3. Select the node object and related field, such as Account and Account Name.
    4. Configure operators to define the section's visibility condition.
        
        For example, select Is Not Null.
4. Add a visibility condition for an element.
    
    For example, display an element only when the account is active.
    
    1. Click **Add Element**, and enter an element label.
    2. On the Visibility Conditions tab, click **Add Condition**.
    3. Select the node object and related field, such as Account and Active.
    4. Configure operators for the element’s visibility condition.
        
        For example, select Equals, and select True.

![A provider card that shows a section called Details and an element called Account Info, along with an account number. The section, element, and field item records are displayed only when the visibility conditions for all three components are met.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/provider_card_visibility_sections_elements.png)

### Configure Boolean Records with Pill Group Item Visibility

Display a boolean record in two ways. Configure different display texts for each the boolean value. Or, display the field and add Yes or No values according to the boolean value.

You can add visibility conditions only for items that are part of a pill group. However, you can add visibility conditions for the element and the section that contain the repeater.

1. From Setup, in the Quick Find box, find and select **Actionable Relationship Center**.
2. In the provider card’s graph, click **Switch to Card**.
3. Create a section, and add a Pill Group element.
4. Configure separate display texts for each the boolean value.
    1. Click **Add Display Text**, and enter the text to display when the boolean value equals Yes.
        
        For example, enter Dispenses Medication.
    2. Configure when the display text item is displayed. Click **Add Condition**.
    3. Select the record’s source object and field, such as Healthcare Provider and Dispenes Medication.
    4. Configure operators to define the display text's visibility.
        
        For example, select Equals and True.
    5. Save your changes.
    6. Configure the boolean value when the source field’s operator equals false.
        
        For example, create a display text item called Doesn’t Dispense Medication, and add the visibility conditions.![A provider card showing the Dispense Medication field by using a boolean value in a pill group.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/provider_card_pill_usage.png)
5. Display the field and add Yes or No values according to the boolean value.
    1. To configure the label to display on the card, click **Add Display Text**, and enter the label that represents the boolean field.
        
        For example, enter Speaker?.
    2. To display boolean values, click **Add Display Text**, and enter a value, such as Yes.
    3. Configure the condition for the item to be visible, click **Add Condition**.
    4. Select the record’s source object and field, such as Healthcare Provider and Speaker.
    5. Configure operators to define the display text's visibility.
        
        For example, select Equals and True.
    6. Save your changes.
    7. Similarly, configure the boolean value when the source field’s operator equals false.
        
        ![A provider card showing a boolean value for the Speaker field, using a pill group and a display text.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/provider_card_pill_usage_another_way.png)