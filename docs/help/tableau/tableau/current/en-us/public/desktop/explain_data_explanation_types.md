---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ac8c6071d1f1ae84c9044a6b5fa30e57a9d62b48e21c0e41261228ee933c3d0
title: Explanation Types in Explain Data
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/explain_data_explanation_types.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/explain_data_explanation_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 047ff8ae5ab4e28638fe0b89d5d27faaf4ccc211861a63f2a0b576b4c3dc6cd1
description: Understand the explanation types Explain Data generates for analyzed marks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Explanation Types in Explain Data

Each time you select a new mark in a viz or dashboard and run Explain Data, Tableau runs a new statistical analysis considering that mark and the underlying data in the workbook. Possible explanations are displayed in expandable sections for the Data Guide pane. For information about how Explain Data analyzes and evaluates explanations, see [How Explain Data Works](https://help.tableau.com/current/public/desktop/en-us/explain_data_explained.htm).

## Explore underlying values

This section lists explanations for each measure that can be explained (referred to as _target measures_). Each explanation listed here describes a relationship with the values of the target measure that are tested on the analyzed mark. Use your real-world, practical understanding of the data to determine if the relationships found by Explain Data are meaningful and worth exploring.

![Explain Data details about an analyzed mark, with text highlighted that describes a higher than expected trip distance sum value of 8,800.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_targetmeasure.png)

In this example, Trip Distance is the target measure

### Underlying Characteristics

These explanations describe how underlying records of the marks in the view may be contributing to the aggregated value of the measure being explained. Mark attributes can include [Extreme Values](#MA-Extreme), [Null Values](#MA-Null), [Number of Records](#MA-NR), or the [Average Value](#MA-AVG) of the mark.

**Note**: For definitions of common terms used in explanations, see [Terms and concepts in explanations](https://help.tableau.com/current/public/desktop/en-us/explain_data_basics.htm#TermsToKnow "Link to definitions of Tableau terms and concepts used in explanations.").

#### Extreme Values

This explanation type indicates if one or more records have values that are significantly higher or lower than most records. If the explanation is supported by a model, it indicates the extreme value is affecting the target measure of the analyzed mark.

When a mark has extreme values, it doesn't automatically mean it has outliers or that you should exclude those records from the view. That choice is up to you depending on your analysis. The explanation is simply pointing out an extreme value in the mark. For example, it could reveal a mistyped value in a record where a banana cost 10 dollars instead of 10 cents. Or, it could reveal that a particular sales person had a great quarter.

**Note**: This explanation must be enabled by the author to be visible in viewing mode for a published workbook. For more information, see [Control Access to Explain Data](https://help.tableau.com/current/public/desktop/en-us/explain_data_control_access.htm).

<table style="border-left-style: none;border-left-width: 6px;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;">
                    <colgroup><col style="width: 100px;">
                    <col style="width: 10px;">
                    <col style="width: 100px;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p><b>This explanation shows:</b>
                                </p>
                                <ul>
                                    <li>The number of underlying records in the analyzed mark.</li>
                                    <li>The extreme value or values contributing to the value of the target measure.</li>
                                    <li>The distribution of values in the mark.</li>
                                    <li>The record details that correspond to each distribution value.</li>
                                </ul>
                                <p><b>Exploration options:</b>
                                </p>
                                <ul>
                                    <li>Hover over a circle in the chart to see its corresponding value. </li>
                                    <li>Select the left or right arrow below the details list to scroll through record details.</li>
                                    <li>If available, select <b>View Full Data</b>, and then select the <b>Full Data</b> tab to see all records in a table.</li>
                                    <li>Select the <span class="uicontrol">Open</span>&nbsp;<img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_openviewicon.png" alt="Open View icon.">&nbsp;icon to see a larger version of the visualization. </li>
                                </ul>
                                <p style="font-weight: bold;">Next steps for analysis:</p>
                                <ul>
                                    <li style="font-weight: normal;">If the number of records is low, examine these values compared to the extreme value.</li>
                                    <li style="font-weight: normal;">If the extreme value is significantly higher or lower than the other record values, exclude it and consider how it changes the value of the analyzed mark.</li>
                                    <li style="font-weight: normal;">When considering the data with and without the extreme value, use this as an opportunity to apply your practical knowledge about the data.<br><br></li>
                                </ul>
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <p style="text-align: left;">
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_exp_ev_dist.gif" alt="In this example, a single extreme value of 463 hours rented is contributing to the higher than expected sum of Total Time Rented of 613 hours.">
                                </p>
                                <p>In this example, a single extreme value of 463 hours rented is contributing to the higher than expected sum&nbsp;of Total Time Rented of 613 hours. </p>
                                <p>A likely reason for this high value could be that someone forgot to dock the bike when they returned it. In this case, the author might want to exclude this value for future analysis.</p>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h5>Visualize the Difference</h5>
                                <p><b>This section shows:</b>
                                </p>
                                <ul>
                                    <li>How the analyzed mark value changes when the extreme value is excluded.</li>
                                </ul>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p><b>Exploration options:</b>
                                </p>
                                <ul>
                                    <li>Select the <span class="uicontrol">Open</span>&nbsp;<img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_openviewicon.png" alt="Open View icon.">&nbsp;icon to see a larger version of the visualization. </li>
                                    <li>Explore the difference with and without the extreme value (or values).</li>
                                    <li>Authors can open the view as a new sheet and apply a filter to exclude the extreme value.</li>
                                </ul>
                                <p style="font-weight: bold;">Next steps for analysis:</p>
                                <ul>
                                    <li>If the extreme value is significantly higher or lower than the other record values, exclude it and see how it changes the value of the analyzed mark.</li>
                                    <li>When considering the data with and without the extreme value, use this as an opportunity to apply your practical knowledge about the data.</li>
                                </ul>
                            </td>
                            <td>&nbsp;</td>
                            <td style="text-align: left;">
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_exp_ev_vizthediff.png" alt="Visualize the Difference header displays with a snapshot of a map, and explanatory text indicating that when the extreme value is excluded, the value changes from 619.3 to 155.5.">
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_exp_ev_vizthediff.gif" alt="In this example, when the extreme value of 483 is excluded, the analyzed mark is no longer high compared to other marks in the view.">
                                </p>
                                <p>In this example, when the extreme value of 483 is excluded, the analyzed mark is no longer high compared to other marks in the view. Other marks now stand out. The author might want to explore the other marks to consider why these other locations have higher hours for bike rentals.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

#### Null Values

The Null Values explanation type calls out situations where there is a higher than expected amount of missing data in a mark. It indicates the fraction of target measure values that are null and how the null values might be contributing to the aggregate value of that measure.

<table style="margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 100px;">
                    <col style="width: 10px;">
                    <col style="width: 100px;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p><b>This explanation shows:</b>
                                </p>
                                <ul>
                                    <li>The percent of values that are null in the target measure for the analyzed mark (blue circle).</li>
                                </ul>
                                <p><b>Exploration options:</b>
                                </p>
                                <ul>
                                    <li>Hover over each circle in the scatter plot to see its details.</li>
                                    <li>Scroll to see more of the chart.</li>
                                    <li>Select the <span class="uicontrol">Open</span>&nbsp;<img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_openviewicon.png" alt="Open View icon.">&nbsp;icon to see a larger version of the visualization.</li>
                                </ul>
                                <p style="font-weight: bold;">Next steps for analysis:</p>
                                <ul>
                                    <li>Optionally exclude null values in the mark for further analysis.</li>
                                </ul>
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/explain_data_nullvalues.png" alt="A scatter plot with Explain Data text explaining that the percentage of null values may be contributing to the average value.">
                                </p>
                                <p>In this example, the percent of null values in the target measure is shown as a blue circle.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

#### Number of Records

This explanation type describes when the count of the underlying records is correlated to the sum. The analysis found a relationship between the number of records that are being aggregated in a mark and the mark's actual value.

While this might seem obvious, this explanation type helps you explore whether the mark's value is being affected by the magnitude of the values in its records or simply because of the number of records in the analyzed mark.

<table style="margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 100px;">
                    <col style="width: 10px;">
                    <col style="width: 100px;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p><b>This explanation shows:</b>
                                </p>
                                <ul>
                                    <li>The number of records in the target measure for the analyzed mark (dark blue bar).</li>
                                    <li>The number of records in the target measure for other marks in the source visualization (light blue bar).</li>
                                </ul>
                                <p><b>Exploration options:</b>
                                </p>
                                <ul>
                                    <li>Hover over each bar to see its details.</li>
                                    <li>Scroll to see more of the chart.</li>
                                    <li>Select the <span class="uicontrol">Open</span>&nbsp;<img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_openviewicon.png" alt="Open View icon.">&nbsp;icon to see a larger version of the visualization.</li>
                                </ul>
                                <p style="font-weight: bold;">Next steps for analysis:</p>
                                <ul>
                                    <li>Compare whether the individual values of records are low or high, or the number of records in the analyzed mark is low or high.</li>
                                    <li>Authors, if you are surprised by a high number of records, you might need to normalize the data.</li>
                                </ul>
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_exp_nr.png" alt="A scatter plot showing the relationship between the count and sum of trip distances, with Explain Data text explaining that the sum of trip distance may be high because of the high number of records in August.">
                                </p>
                                <p>In this example, the number of records for Trip Distance is listed for each value of Ride Month, which is a dimension in the original visualization. August has the highest total trip distance value.</p>
                                <p>You might explore whether August has the highest value for trip distance because more rides occurred in August, or if it has the highest trip distance because some rides were longer.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

#### Average Value of Mark

This explanation type describes when the average of a measure is correlated to the sum. Compare whether the average value is low or high, or the number of records is low or high.

<table style="margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 100px;">
                    <col style="width: 10px;">
                    <col style="width: 100px;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p><b>This explanation shows:</b>
                                </p>
                                <ul>
                                    <li>The average of the target measure for each value of a dimension used in the source visualization.</li>
                                </ul>
                                <p><b>Exploration options:</b>
                                </p>
                                <ul>
                                    <li>Hover over each bar to see its details.</li>
                                    <li>Scroll to see more of the chart.</li>
                                    <li>Select the <span class="uicontrol">Open</span>&nbsp;<img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_openviewicon.png" alt="Open View icon.">&nbsp;icon to see a larger version of the visualization.</li>
                                </ul>
                                <p><b>Next steps for analysis:</b>
                                </p>
                                <ul>
                                    <li>Compare whether the average value is low or high, or the number of records is low or high. For example, are profits high because you sold a lot of items or because you sold expensive items?</li>
                                    <li>Try to figure out why the analyzed mark has a significantly higher or lower average value.</li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_exp_ar_ctr.png" alt="Average Trip Distance dimension selected with an explanation that the average trip distance is increasing the expected sum of trip distance for the explained mark.">
                                <p>In this example, the average trip distance for August is not significantly higher or lower than most months. This suggests that trip distance is higher for August because there were more rides in August, rather than from people taking longer rides.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### Contributing Single Value

Use this explanation to understand the composition of the record values that make up the analyzed mark.

This explanation type identifies when a single value in an unvisualized dimension may be contributing to the aggregate value of the analyzed mark. An unvisualized dimension is a dimension that exists in the data source, but isn't currently being used in the view.

This explanation indicates when every underlying record of a dimension has the same value, or when a dimension value stands out because either many or few of the records have the same single value for the analyzed mark.

**Note**: For definitions of common terms used in explanations, see [Terms and concepts in explanations](https://help.tableau.com/current/public/desktop/en-us/explain_data_basics.htm#TermsToKnow "Link to definitions of Tableau terms and concepts used in explanations.").

<table style="margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 100px;">
                    <col style="width: 10px;">
                    <col style="width: 100px;">
                    </colgroup><tbody>
                        <tr>
                            <td><b>This explanation shows:</b>
                                <ul>
                                    <li>The percent of the number of records for a single value of a dimension for the analyzed mark (blue bar) versus all marks (gray bar) in the source visualization.</li>
                                    <li>The percent of the number of records for all other values of a dimension for the analyzed mark (blue bar) versus all marks (gray bar)&nbsp;in the source visualization.</li>
                                    <li>The average of the target measure for the single value of a dimension in the analyzed mark&nbsp;(blue bar) versus all marks (gray bar).</li>
                                    <li>The average of the target measure for all other values of a dimension for the analyzed mark (blue bar) versus all marks (gray bar) in the source visualization.</li>
                                </ul>
                                <p><b>Exploration options:</b>
                                </p>
                                <ul>
                                    <li>Hover over each bar to see its details.</li>
                                    <li>Select the <span class="uicontrol">Open</span>&nbsp;<img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_openviewicon.png" alt="Open View icon.">&nbsp;icon to see a larger version of the visualization.</li>
                                </ul>
                                <p><b>Next steps for analysis:</b>
                                </p>
                                <ul>
                                    <li>Use this explanation to understand the composition of the record values that make up the analyzed mark.</li>
                                    <li>Authors might want to create a new visualization to explore any unvisualized dimension surfaced in this explanation.</li>
                                </ul>
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_exp_rsv_ctr.png" alt="Explain Data details for a selected mark with bar charts showing records that impact the value.">
                                <p>In this example, the statistical analysis has exposed that many of the rides come from the station neighborhood of Back Bay. Note that Station Neighborhood is an unvisualized dimension that has some relationship to Trip Distance in the underlying data for the source visualization. </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### Top Contributors

Use this explanation to see the values that make up the largest fraction of the analyzed mark.

For a COUNT aggregation, the top contributors show dimension values with the most records. For SUM, this explanation shows dimension values with the largest partial sum.

### Contributing Dimensions

Use this explanation to understand the composition of the record values that make up the analyzed mark.

This explanation type shows that the distribution of an unvisualized dimension may be contributing to the aggregate value of the analyzed mark. This type of explanation is used for target measure sums, counts, and averages. An unvisualized dimension is a dimension that exists in the data source, but isn't currently being used in the view.

**Note**: For definitions of common terms used in explanations, see [Terms and concepts in explanations](https://help.tableau.com/current/public/desktop/en-us/explain_data_basics.htm#TermsToKnow "Link to definitions of Tableau terms and concepts used in explanations.").

<table style="margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 100px;">
                    
                    <col style="width: 10px;">
                    
                    <col style="width: 100px;">
                    
                    </colgroup><tbody>
                        <tr>
                            <td><b>This explanation shows:</b>
                                <ul>
                                    <li>The percent of the number of records for all values of a dimension for the analyzed mark (blue bar) versus all values of a dimension for all marks (gray bar) in the source visualization.</li>
                                    <li>The average of the target measure for all values of a dimension for the analyzed mark&nbsp;(blue bar) all values of a dimension for all marks (gray bar).</li>
                                </ul>
                                <p><b>Exploration options:</b>
                                </p>
                                <ul>
                                    <li>Hover over each bar to see its details.</li>
                                    <li>
								Scroll to see more of the chart.
							</li>
                                    <li>Select the <span class="uicontrol">Open</span>&nbsp;<img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_openviewicon.png" alt="Open View icon.">&nbsp;icon to see a larger version of the visualization.</li>
                                </ul>
                                <p><b>Next steps for analysis:</b>
                                </p>
                                <ul>
                                    <li>Use this explanation to understand the composition of the record values that make up the analyzed mark.</li>
                                    <li>Authors might want to create a new visualization to explore any unvisualized dimensions surfaced in this explanation.</li>
                                </ul>
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_exp_rd_ctr.png" alt="Explain Data details for a selected mark and its distribution.">
                                <p>In this example, the statistical analysis has exposed that more rides were taken from South Station and MIT and fewer rides were taken from Charles Circle and&nbsp;Kendall, compared to rides taken for marks overall. </p>
                                <p>Note that Station Name is an unvisualized dimension that has some relationship to Trip Distance in the underlying data for the source visualization. </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### Contributing Measures

This explanation type shows that the average of an unvisualized measure may be contributing to the aggregate value of the analyzed mark. An unvisualized measure is a measure that exists in the data source, but isn't currently being used in the view.

This explanation can reveal a linear or quadratic relationship between the unvisualized measure and the target measure.

**Note**: For definitions of common terms used in explanations, see [Terms and concepts in explanations](https://help.tableau.com/current/public/desktop/en-us/explain_data_basics.htm#TermsToKnow "Link to definitions of Tableau terms and concepts used in explanations.").

<table style="margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 100px;">
                    
                    <col style="width: 10px;">
                    
                    <col style="width: 100px;">
                    
                    </colgroup><tbody>
                        <tr>
                            <td><b>This explanation shows:</b>
                                <ul>
                                    <li>The relationship between the sum&nbsp;of the target measure and the average of an unvisualized measure for the analyzed mark (blue circle) and all marks (gray circles) in the view.</li>
                                    <li>If the sum of the target measure is high or low because the average value of the unvisualized measure is high or low.</li>
                                </ul>
                                <p><b>Exploration options:</b>
                                </p>
                                <ul>
                                    <li>Hover over each circle to see its details.</li>
                                    <li>Select the <span class="uicontrol">Open</span>&nbsp;<img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_openviewicon.png" alt="Open View icon.">&nbsp;icon to see a larger version of the visualization.</li>
                                </ul>
                                <p><b>Next steps for analysis:</b>
                                </p>
                                <ul>
                                    <li>Authors might want to create a new visualization to explore any unvisualized measures surfaced in this explanation.</li>
                                </ul>
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_exp_rm_ctr.png" alt="Explain Data details for a selected measure.">
                                <p>In this example, one possible reason why trip distance is high is because the average total time rented is also high.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Other things to explore

This section provides possible reasons why the analyzed mark is unique or unusual. These explanations:

- Do not explain why the value of this mark is what it is.
- Are not related in any way to the value of the measures in the source visualization.
- Do not take any target measures into account.

### Other Dimensions of Interest

Use this explanation to understand the composition of the record values that make up the analyzed mark.

The distribution of an unvisualized dimension in the analyzed mark is unusual compared to the distribution of values for all other marks in the view. An unvisualized dimension is a dimension that exists in the data source, but isn't currently being used in the view.

**Note**: For definitions of common terms used in explanations, see [Terms and concepts in explanations](https://help.tableau.com/current/public/desktop/en-us/explain_data_basics.htm#TermsToKnow "Link to definitions of Tableau terms and concepts used in explanations.").

<table style="margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 100px;">
                    
                    <col style="width: 10px;">
                    
                    <col style="width: 100px;">
                    
                    </colgroup><tbody>
                        <tr>
                            <td><b>This explanation shows:</b>
                                <ul>
                                    <li>The percent of the number of records for all values of a dimension for the analyzed mark (blue bar) versus all values of a dimension for all marks (gray bar) in the source visualization.</li>
                                </ul>
                                <p><b>Exploration options:</b>
                                </p>
                                <ul>
                                    <li>Hover over each bar to see its details.</li>
                                    <li>
								Scroll to see more of the chart.
							</li>
                                    <li>Select the <span class="uicontrol">Open</span>&nbsp;<img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_openviewicon.png" alt="Open View icon.">&nbsp;icon to see a larger version of the visualization.</li>
                                </ul>
                                <p><b>Next steps for analysis:</b>
                                </p>
                                <ul>
                                    <li>Use this explanation to understand the composition of the record values that make up the analyzed mark.</li>
                                    <li>Authors might want to create a new visualization to explore any unvisualized dimensions surfaced in this explanation.</li>
                                </ul>
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/explaindata_exp_rd_tvd.png" alt="Explain Data details for other dimensions of interest.">
                                <p>In this example, a high percentage of records are associated with overcast weather. Because the data is about bike rentals in Boston, and the analyzed mark is Trip Distance for August, we can assume that the weather is typically warm and humid. People might have rented bikes more often on overcast days to avoid the heat. It's also possible there were more overcast days in August.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>