---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e946d8164bb6f5e94ab880e6c1140851b60003489ad6311ecea4e376614ea86b
title: Edit Primary Aliases
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/multipleconnections_edit_primary_aliases.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/multipleconnections_edit_primary_aliases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b9700a717bbc858bb23de05f56e5a00298ba4c053235e6e1cc194c9975c84748
description: Alias field values using data blending to rename dimension values.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Alias Field Values Using Data Blending

Data blending is a method for combining data. Data blending works by supplementing the data in the primary data source with the data in the secondary data source.

Aliasing is the alternative name that you can assign to a value in a dimension field. You can use aliases to rename specific values within a dimension. This can be useful when you want to show more relevant or descriptive dimension values in your view than what the original data provides.

You can use data blending as a method for re-aliasing values in a data source by using field values from another data source. To do this, there must be a field in the secondary data source that contains aliases for a field in the primary data source.

For example, suppose you have a primary data source that contains information on fruit, including fruit names and code values that the fruit are associated with. A secondary data source contains a field with more descriptive code values.

<table>
                    <colgroup>
                    </colgroup>
                    <tbody>
                        <tr>
                            <td><b>Primary data source</b>
                                <table class="table--plain">
                                    <colgroup><col>
                                    <col>
                                    </colgroup><tbody>
                                        <tr>
                                            <td><b>Fruit</b>
                                            </td>
                                            <td><b>Fruit ID</b>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>Apple</td>
                                            <td>A</td>
                                        </tr>
                                        <tr>
                                            <td>Banana</td>
                                            <td>B</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                            <td><b>Secondary data source</b>
                                <table class="table--plain">
                                    <colgroup><col>
                                    </colgroup><tbody>
                                        <tr>
                                            <td><b>Alternate ID</b>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>APP</td>
                                        </tr>
                                        <tr>
                                            <td>BAN</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                    </tbody>
                </table>

When you re-alias a field in your primary data source, you can create a view that replaces the original code values with the more descriptive code values.

**Note:** After you have used the secondary data source to provide aliases for the primary data source, you no longer need the secondary data source and can close it.

### To alias field values

1. Set up the primary and secondary data sources and establish a relationship between the data sources. For more information, see [Blend Your Data](https://help.tableau.com/current/public/desktop/en-us/multiple_connections.htm#step4relationships). The data sources used in this example are Fruit Stand and Alternate ID.
    
    ![A data pane with Fruit Stand value selected.](/tableau/current/en-us/public/desktop/en-us/Img/blending_editprimaryalias_ex_main.png)
2. Select the primary data source in the Data pane, and then drag the field that you want to alias to the view.
    
    For this example, Fruit Stand is the primary data source.
3. Select the secondary data source in the Data pane, and drag the field that contains the alias information to the view.
    
    For this example, Alternate ID is the secondary data source. **Note:** The field you are using to alias the field values in the primary data source cannot be the linking field you are using to link the primary and secondary data sources.
    
    In this example, Alternate ID field in the secondary data source contains the aliasing information needed by the Fruit Stand field in the primary data source.
    
    ![A table displaying fruit IDs and their alternative IDs.](/tableau/current/en-us/public/desktop/en-us/Img/blending_editprimaryalias_ex_primarysecondary.png)
4. Right-click (control-click on a Mac) the field from the secondary data source and select Edit Primary Aliases.
    
    Values in the primary data source must have corresponding alias values in the secondary data source. An asterisk under Has Alias confirms that the data sources have corresponding alias values .
    
    ![A dialog box for editing aliases of a Fruit ID.](/tableau/current/en-us/public/desktop/en-us/Img/blending_editprimaryalias_ex_dialog.png)

**Note:** If asterisks don't appear under Has Alias, then either the secondary data source doesn't have the corresponding aliases to match the field values in the primary data source, or there is more than one field value in the primary data source that has the same alias in the secondary data source. In cases like this, aliasing field values in the primary data source with data from the secondary data source is not possible.

6. Click OK. The alias values in the secondary data source replace the field values in the primary data source. In this example, the more descriptive code values from Alternate ID field replaces the values in the Fruit ID field.
    
    ![A dashboard with Fruit ID and Alternative ID rows.](/tableau/current/en-us/public/desktop/en-us/Img/blending_editprimaryalias_ex_aliased.png)
7. (Optional) Select the secondary data source from the Data menu, and select Close.