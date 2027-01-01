---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a403b782009dc49abe46b6958bb0b417630cce22aed22d729cbfc7c446f125b
title: Conditionally Display Omniscript Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_conditionally_display_elements_using_the_conditional_view_property_19389.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_conditionally_display_elements_using_the_conditional_view_property_19389.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1aef2c478a5c458ec5245b6f4d46d93551f0008d166bb1c3c43e10b970eface
description: With the Conditional View property, you can hide an element or a group of elements in a block or step based on certain conditions. Every step, block, or element supports at least one conditional view. Elements contain up to three conditional view options depending on the type of element. For example, an action outside of a step doesn’t have a Read-Only option since the action isn’t visible.
products:
  - Omnistudio
release: "264"
---
# Conditionally Display Omniscript Elements

With the Conditional View property, you can hide an element or a group of elements in a block or step based on certain conditions. Every step, block, or element supports at least one conditional view. Elements contain up to three conditional view options depending on the type of element. For example, an action outside of a step doesn’t have a Read-Only option since the action isn’t visible.

When you hide an element in an Omniscript, Omnistudio sets the contents of the element to null in the data JSON. Consider this behavior if your Omniscript references the hidden field. For example, suppose a Set Error element assesses whether a Text element is filled before proceeding to the next page. If the Text element is conditionally hidden, the Text element value is null, and the error is set.

1. From an element's properties, expand **Conditional View** section.
2. Select a **Condition Type** from the dropdown menu.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77995e65">
                    <p style="margin-bottom:0;">Condition</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77995e71">
                    <p style="margin-bottom:0;">Description</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d77995e65 ">
                    <p style="margin-bottom:0;">
                      <strong class="uicontrol">Show Element if True</strong>
                    </p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77995e71 ">
                    <p>The element renders only if the conditional is true. If the
                      conditional is false, the element is hidden from the UI.</p>
                    <p style="margin-bottom:0;">For
                      blocks, this condition type is the only one available.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d77995e65 ">
                    <p style="margin-bottom:0;">
                      <strong class="uicontrol">Disable Read Only if True</strong>
                    </p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77995e71 ">
                    <p style="margin-bottom:0;">Disables Read Only on an element if the conditional is true. If the
                      value is false, the element becomes Read Only.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d77995e65 ">
                    <p style="margin-bottom:0;">
                      <strong class="uicontrol">Set Element to Required if True</strong>
                    </p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77995e71 ">
                    <p style="margin-bottom:0;">The element becomes required if the condition is true.</p>
                  </td>

                </tr>
              </tbody>
            </table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note If a condition type isn't listed for an element, it isn't supported. Adding it using the JSON editor doesn't work.
3. Choose the logical operator for the group (AND or OR). The AND operator requires that all conditions are met. The OR operator requires that at least one condition is met.
4. Click **Add Condition**.
5. In the left operand, enter the name of the element in plain text.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    If the element is repeatable, enter the name of the element followed by |n, where n is the nth repeated element. For example, if Age is repeated, Age|2 refers to the second instance of the repeated element.
6. In the right operand, enter one of these syntax types:
    - If the element type is Text, enter the string in plain text.
    - If the element type is Checkbox or Disclosure, enter **true** or **false**.
    - If the element type is Number, enter a number.
    - If the element type is Select or Radio, type in the name of the option in plain text—for example, **Yes** or **No**.
    - If the element type is Multi-Select, enter a semicolon-separated string. For example, **Ind** | **;** | **Small**.
    - If the element type is Date, Time, or Date/Time, enter a value in **ISO format**:
        - Date—2014-10-01T07:00:00.000Z (Wed Oct 01 2014 00:00:00 GMT-0700 (PDT)
        - Date/Time—1970-01-02T06:19:00.000Z (Tue Feb 17 2015 22:20:03 GMT-0800 (PST))
        - Time—2015-02-21T00:09:40.270Z (Thu Jan 01 1970 22:19:00 GMT-0800 (PST))
        - Date—2014-10-01T07:00:00.000Z (Wed Oct 01 2014 00:00:00 GMT-0700 (PDT)
        - Date/Time—1970-01-02T06:19:00.000Z (Tue Feb 17 2015 22:20:03 GMT-0800 (PST))
        - Time—2015-02-21T00:09:40.270Z (Thu Jan 01 1970 22:19:00 GMT-0800 (PST))
    - The right operand supports merge fields, for example `Name = %contactLastName%`.
7. If you're using the designer on a managed package, click the **Hide Conditional Elements** checkbox to hide all of the conditional elements in the Omniscript. The conditional elements are marked with a yellow eye icon.

## Running Validation with onChange

Omniscripts run validation when a user clicks out of a field by using the onBlur function.

1. In the Setup properties, click **Edit as JSON**.
2. Add the property "commitOnChange": true.
3. Preview the behavior.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    In LWC Omniscripts, the onChange behavior runs after a half-second delay.