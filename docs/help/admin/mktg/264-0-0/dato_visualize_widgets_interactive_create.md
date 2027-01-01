---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0c0fb29aa5b5ef467e1c9627eb6106cd4138a6a575c779cab41d177f36651f7
title: Create an Interactive Filter Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_widgets_interactive_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_interactive_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bf683fc05a78a0b5e4f9ed84e851e4725881d0c86ef80ebfd64ac2391582a06
description: The interactive filter widget manages the filter settings for other widgets in a dynamic, flexible manner. It shows the values contained in a given dimension, and you can apply it to specific widgets on the page. In the Drop Down display, the widget lists only the first 500 values. To find other values, use the search box.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create an Interactive Filter Widget

The interactive filter widget manages the filter settings for other widgets in a dynamic, flexible manner. It shows the values contained in a given dimension, and you can apply it to specific widgets on the page. In the Drop Down display, the widget lists only the first 500 values. To find other values, use the search box.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d16003e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d16003e38 ">To create an interactive filter widget </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16003e38 ">Admin and Power User</td>

          </tr>
        </tbody>
      </table>

In the interactive filter’s search box, search for values to filter widgets by. If you need multiple values, enter the exact term and then add a comma between each value.

A page can have several interactive filters, and users can select a combination of filter settings.

1. Go to the **Visualize** tab.
2. To enter edit mode, click the pencil icon.
3. To add a widget, click the **+** icon.
4. In the Interactive section, select **Filter**.
5. To add data to your widget, click the **+** icon.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note
    
    - The interactive filter widget supports calculated dimensions. You don’t need to set up the calculated dimension with a related measurement. You can select dimensions only.
    - When the selected dimension has more than 300 values, the widget shows an error message. You can use a filter to narrow down the value number.
6. To turn on this option, click the arrow next to the **Auto Set Values** field, and select the **Manual Set Values** option.
7. To edit the values, click the pencil icon. The Set Values Manually dialog appears.
8. Insert the value that you require, and then click **Add Value**.
9. Select **Equals** or **Contains** in the Filtering Operator area. This selection affects the dimension values included in the widget.
10. Save your work.

After you select a dimension these options are available:

- **Auto Set Value** — automatically lists the filter values shown in the widget according to the dimension selected.
- **Manual Set Values** — lets you define the filter values shown in the widget. For example, to provide the option to filter by a few specific campaigns and not all campaigns in the workspace, define the specific campaigns here.
- **Set Default Values** — set default values for your filter widget so that each time the page loads these values appear. Select the values that you require from the dropdown list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note If you have a long list of values, you can use the Search option to search for the values you require.
- Apply to Specific Widgets — select the widgets to which you want to apply the filter instead of applying it to all widgets on the page by default.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note If you delete a widget that has an interactive filter widget applied to it, the interactive filter widget resets its settings to the default: applying the filter to all the widgets on the page. Filtering issues can result after you save and refresh the page.
- **Cascading Filters** — to apply one filtering component (a page or an interactive filter widget) to other interactive filter widgets, select this checkbox.
- **Retain User Selection** — select this checkbox to save the interactive filter widget settings that you apply per user to a dashboard page or collection. When you switch between collections or dashboard pages, the same settings appear.

More options are available in the Filter and Data tab.

- **Filtering Display** — select how to show the filter selections within the interactive filter widget. These suboptions are available:
    - **List** — lists all the filter values within the widget.
    - **Drop Down** — places the filter values in a dropdown list within the widget. The list shows the first 500 values. To find other values, use the search box.
    - **Search Box** — places a search box within the widget, where you can search for the filter to apply.

Depending on the selected filtering display, the following options are available:

- **Selection Method** — define whether users can select a single filter selection or multiple filter selections.
- **List Display** — select how to show the list within the widget: vertically or horizontally. This option applies only to the list filtering display.
- **Filtering Operator** — define how the search box searches for values. **Equals** requires an exact match to the value that you’re searching for, while **Contains** searches for a value based on what’s entered. This option applies only to the search box filtering display.
- **Limit Selection** — select this checkbox to limit the number of selections a user can make within the interactive filter widget. This option is helpful when the creator of the dashboard page wants to prevent users from using too many filters simultaneously. This option is available only when **Multiple** is selected in the Selection Method box. Insert the number that you want to limit the selections to.
- **Show Search Box** — select this checkbox to show a search box and the list of values in the widget.
- **Value(s) must be selected** — select this checkbox to require users to select at least one value in the interactive filter widget.

After creating an interactive filter widget, you can search for values to filter widgets within the widget’s search box. If you need multiple values, enter the exact term and then add a comma between each value.