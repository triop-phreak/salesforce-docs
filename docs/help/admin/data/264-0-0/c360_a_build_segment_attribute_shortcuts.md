---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d4abef0428220c1bdd9cec8fe13f9fe108ebebc0f05474a0313f63077bc6e76
title: Build a Segment with Attribute Shortcuts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_build_segment_attribute_shortcuts.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_build_segment_attribute_shortcuts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5a3d5795428b15f60534f657095473c3b4113bb1eee4c8a01d92279d71dbcec
description: Speed up segment creation by using attribute shortcuts that store filter attributes with preconfigured data model paths. Instead of browsing the full attribute library, select from shortcuts that your team has set up.
products:
  - Data 360
release: "264"
---
# Build a Segment with Attribute Shortcuts

Speed up segment creation by using attribute shortcuts that store filter attributes with preconfigured data model paths. Instead of browsing the full attribute library, select from shortcuts that your team has set up.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d94566e69">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94566e69 ">To use attribute shortcuts in a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94566e69 ">
              <p>Any one of these permission sets:</p><a name="c360_a_build_segment_attribute_shortcuts__ul_build_shortcut_perms"><!-- --></a>
              <ul id="c360_a_build_segment_attribute_shortcuts__ul_build_shortcut_perms">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you've created attribute shortcuts for your organization.

Attribute shortcuts give you quick access to commonly used filter attributes without requiring you to navigate the data model. Each shortcut has the segment-on object, path, and target attribute configured, so you only need to set the operator and values for your filter criteria. You can combine shortcuts with standard data model attributes in the same segment.

1. In Data 360, click **Segments**.
2. Open an existing segment and click **Edit Rules**, or create a new segment and go to the segment builder canvas.
3. In the attribute library panel, click the **Shortcuts** tab.
    
    The tab shows all available attribute shortcuts.
4. Find the shortcut you want to use. You can scroll through the list or search by name.
5. Drag the shortcut from the panel onto the segment canvas.
    
    When you drag a shortcut, Data 360 checks whether it's compatible with the current container. Data 360 disables shortcuts that target attributes in a different container and prevents you from dropping them onto the canvas. It enables only shortcuts that match the current container's configuration.
6. (Optional) To verify the shortcut's configuration, click **View Configuration**.
    
    The configuration window shows the segment-on object, object path, and attribute name.
7. Configure the filter criteria for the shortcut.
    1. Select an operator, for example, equals, greater than, or contains.
    2. Enter or select the values for your filter.
8. Click **Done** to confirm the filter.
9. To add more shortcuts, repeat steps 4–8.
    
    You can also switch to the Data Model tab to add standard attributes alongside your shortcuts. You can combine shortcuts and data model attributes by using AND or OR logic and nest filters up to three levels within a container.
10. Save your segment rules.