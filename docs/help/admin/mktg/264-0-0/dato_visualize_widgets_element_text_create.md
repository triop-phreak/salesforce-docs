---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14f8c6443f8d9835a4cc86c589d3bc7136877aa65b9864383c995db37f38da73
title: Create a Rich Text Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_widgets_element_text_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_element_text_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4f38c10f034cefcddebbf542a25d2da30a484453620423e9fe7a39223b0a823
description: The rich text widget allows you to enter freestyle text in your page and edit it with an editor. You can also make a query and then display the results of that query within the widget. You can also style the text any way you want.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Rich Text Widget

The rich text widget allows you to enter freestyle text in your page and edit it with an editor. You can also make a query and then display the results of that query within the widget. You can also style the text any way you want.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d30925e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d30925e38 ">To create a widget </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30925e38 ">Admin and Power User</td>

          </tr>
        </tbody>
      </table>

The most common uses of rich text widgets are to:

- Write notes and add commentary to pages.
- Dynamically return query performance results in a textual manner.
- Create simple headlines or sections.

1. Navigate to **Visualize**.
2. Select the dashboard, and then the page you want to add a widget to.
3. To edit the selected page, click the pencil icon.
4. To add a new widget, click the **+** icon.
5. Scroll down to the **Elements** section, and click **Rich Text**.
    
    After you add a rich text widget, customize the information you want to display in the widget. The rich text widget is set up just like all other widgets and offers basic editing options. If you want to create a widget using HTML, CSS, or Server-Side JavaScript, use a custom widget instead.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note It’s possible to switch a rich text widget to a custom widget under the **Data** tab when editing the widget. Selecting the custom widget icon takes all the content from your rich text widget and converts it into code in the custom widget. It’s important to note that this process is irreversible—you can’t switch a custom widget back to a rich text widget.
6. After you create a rich text widget, customize the information displayed in the widget by opening the Rich Text Editor. Click the pencil icon next to **Rich Text Editor**.

From here you can customize the information displayed in the widget. These options are available:

- **Query** — Queries your data based on the tokens selected and displays the result in the widget.
    
    Syntax: {Query(Field Name, type, delimiter)}
    
    Example: `{Query(Campaign Name, none, @)}` displays the following:
    
    ![rich text element example 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/visualize/dato_viz_element_text1.png)
- **Filter** — Displays the filters applied to the widget.
    
    Syntax: {Filter(Field Name, type, delimiter)}
    
    Example: `{Filter(Campaign Name, list, )}` displays the following:
    
    ![list element example 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/visualize/dato_viz_element_text2.png)
- **Table** — Displays a table of the fields selected in the **FIELDS** section. To display the table, you must select whether to include a Total row by including true or false in the token. True displays the Total row, false doesn’t.
    
    Syntax: {Table(true/false)}
    
    Example: `{Table(true)}` displays the following:
    
    ![element table example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/visualize/dato_viz_element_table_example.png)

These query tokens can be used:

- **Dimension** – {Query.Dimension Name} — Displays all the dimension values available in the widget.
- **Measurement** – {Query.Measurement Name} — Displays all the measurement values available in the widget.
- **Table**– {Query.Table} — Displays all the dimensions and measurements in a table format. For the **type**, enter your preferred display method. These options are available:
    
    - none (Concatenated)
    - bullet
    - list
    - Number
    
    For the delimiter, enter how you want the values to be separated when using concatenate values. When using concatenating values, the display is a string of values separated by a separator of your choice.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note

- Every dimension and measurement you include in the editor section must also be entered in the FIELDS section.
- A query token retrieves all the available values for that query. To narrow the results, add a filter to the widget.

#### See Also

- [Create a Widget](https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_create.htm&release=264.0.0&type=5 "You can create a widget from the Visualize tab.")
- [Add Data to Your Widget](https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_create_add_data.htm&release=264.0.0&type=5 "You can add data to your widget by selecting the measurements and dimensions you want to display. This step is mandatory because you can’t save the widget without data.")
- [Create a Custom Widget](https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_element_custom_create.htm&release=264.0.0&type=5 "Custom widget is a complete development interface within Marketing Cloud Intelligence collections that allows nearly limitless dashboard page design and behavior. It includes HTML, CSS, and JavaScript coding environments, with access to a full library of functions that provide ready-to-use page visualization, navigation, and API solutions.")
- [Add a Filter to a Widget](https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_create_filter.htm&release=264.0.0&type=5 "Narrow what a widget shows by adding a filter, for example, limiting results to a particular campaign.")