---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c32527338276a14784a054f91209a707b3b74406260412903d41234113d1709
title: Choose the Right Chart Type for Your Data
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/what_chart_example.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/what_chart_example.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 556dbf099a73693616c9d6fe8cb82bf29478bdeefe439b327e7b4848c61fec46
description: Choose the right chart type for your data and analysis.
---
[Skip to main content](#main-content)

# Choose the Right Chart Type for Your Data

What chart or graph works best for your data? In Tableau, form follows function. The visualization (or viz) you create depends on:

- The questions you are trying to ask
- The properties of your data
- How you want to present and communicate your insights to others

For example, showing the growth in sales each year requires a different visualization than showing the connection between discounted items and their profitability. Knowing what you need to show will help determine how you want to show it.

This topic presents nine different types of information that you can display with a visualization. This isn't a comprehensive list, and there are bound to be exceptions to these categories. With experience you will be able to more quickly assess what chart type you want to create. Because Tableau is flexible, we encourage you to think outside the box. However, before you think outside the box, it's helpful to start with some common chart types.

<table style="width: 100%;">
                    <colgroup><col style="width: 50%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="change-over-time">Change over time</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/whatchart_change_over_time_header.png" alt="A line chart shows change over time.">
                                </p>
                                <h4>Related topics</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/buildexamples_line.htm" class="xref">Building Line Charts</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/dates.htm" class="xref">Dates and Times</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/dates_continuous.htm" class="xref">Continuous Dates</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>Showing a change over time for a measure is one of the fundamental categories of visualizations. There are many options for exploring change over time, including line charts, slope charts, and highlight tables.  </p>
                                <p>To show change over time, you need to know the value you expect to change, and how to work with Date fields in Tableau.</p>
                                <h4>What kind of question does this chart answer?</h4>
                                <ul>
                                    <li>How has this measure changed in the past year?</li>
                                    <li>When did this measure change?</li>
                                    <li>How quickly has this measure changed?</li>
                                </ul>
                                <div>
                                    <h4>More inspiration</h4>
                                    <ul>
                                        <li><a href="https://www.tableau.com/solutions/workbook/day-of-week-analysis" target="_blank">Understand change over time with time-series analysis</a>
                                        </li>
                                        <li><a href="https://youtu.be/iDll2j1Izts" target="_blank">New Ways to Visualize Time</a>
                                        </li>
                                        <li><a href="https://www.tableau.com/learn/whitepapers/visualizing-time-beyond-line-chart" target="_blank">Visualizing Time: Beyond the Line Chart</a>
                                        </li>
                                        <li><a href="https://public.tableau.com/views/VisualVocabulary/ChangeoverTime" target="_blank">Examples of Change Over Time</a>
                                        </li>
                                    </ul>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="correlation">Correlation</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/whatchart_correllation_header.png" alt="A scatterplot shows how variables correlate.">
                                </p>
                                <h4>Related topics</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/buildexamples_scatter.htm" class="xref">Build a Scatter Plot</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/maps_howto_heatmap.htm" target="_blank" class="xref">Create Heatmaps that Show Trends or Density in Tableau</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/trendlines_add.htm" class="xref">Add Trend Lines to a Visualization</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>Sometimes you have two variables and are looking for the relationship between them. For example, you may be looking for the relationship between classroom size and school graduation rate, or how much lung capacity relates to endurance. (But remember, correlation does not always equal causation.)</p>
                                <p>Correlation can be shown with scatter plots or highlight tables, and you can use Tableau's <a href="https://help.tableau.com/current/public/desktop/en-us/environ_workspace_analytics_pane.htm" target="_blank">analytics objects</a> to show the strength of the correlation.</p>
                                <h4>What types of question can this chart answer?</h4>
                                <ul>
                                    <li>Are these two measures related? How strongly?</li>
                                    <li>Are some measures more related than others?</li>
                                    <li>How strongly related are these measures?</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="magnitude">Magnitude</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/whatchart_magnitude_header.png" style="width: auto;height: auto;" alt="A bar chart shows the relative value of discrete items.">
                                </p>
                                <h4>Related topics</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/buildexamples_bar.htm" class="xref">Build a Bar Chart</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/buildexamples_bubbles.htm" class="xref">Build a Packed Bubble Chart</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/buildexamples_line.htm" class="xref">Building Line Charts</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>Magnitude shows the relative size or value of two or more discrete items. If you are comparing sales for different regions, you are looking at magnitude. </p>
                                <p>Magnitude charts include bar charts, packed bubble charts, and line charts. </p>
                                <h4>What types of question can this chart answer?</h4>
                                <ul>
                                    <li>Which of these dimension members has the highest measure?</li>
                                    <li>Are there any exceptional dimensions?</li>
                                    <li>How large of a gap is there between the lowest and highest measure between these dimensions?</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="deviation">Deviation</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/whatchart_divergence_header.png" alt="A bar chart shows how far a value varies from a baseline.">
                                </p>
                                <h4>Related topics</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/buildexamples_bar.htm" class="xref">Build a Bar Chart</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/qs_bullet_graphs.htm" class="xref">Build a Bullet Graph</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/calculating_z_scores.htm" class="xref">Calculate Z-scores</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>Deviation charts show how far a value varies from some baseline, such as the average or median. If you wanted to know which items had unusually high or low profit margins, you would use a deviation chart.</p>
                                <p>You can use bullet charts, bar charts, and combination charts to show deviation. You can also find the statistical significance of the deviation using a Z-score.</p>
                                <h4>What types of question can this chart answer?</h4>
                                <ul>
                                    <li>How far from the norm does this measure stray?</li>
                                    <li>How important are the deviations in this measure?</li>
                                    <li>Is there a pattern to the deviations?</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="distribution">Distribution</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/whatchart_distribution_header.png" alt="A bar chart shows the distribution of data points.">
                                </p>
                                <h4>Related topics</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/buildexamples_histogram.htm" class="xref">Build a Histogram</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/buildexamples_boxplot.htm" class="xref">Build a Box Plot</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/pareto.htm" class="xref">Create a Pareto Chart</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/population_pyramid.htm" class="xref">Create a Population Pyramid</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>When you are trying to find the frequency of events within a population, you are looking at the distribution. If you are showing the number of respondents to a survey by age, or the frequency of incoming calls by day, a distribution chart might be the best choice.</p>
                                <p>Distribution charts include histograms, population pyramids, Pareto charts, and box plots.</p>
                                <h4>What types of question can this chart answer?</h4>
                                <ul>
                                    <li>Are events clustered around a certain probability?</li>
                                    <li>Which population group buys the most items?</li>
                                    <li>When are the busiest times in our work day?</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="ranking">Ranking</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/whatchart_ranking_header.png" alt="A bar chart shows the relative ranking of all members of a dimension.">
                                </p>
                                <h4>Related topics</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/buildexamples_bar.htm" class="xref">Build a Bar Chart</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/calculations_tablecalculations_definebasic_runningtotal.htm" class="xref">Table Calculation Types</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/sortgroup_sets_topn.htm" class="xref">Sets for Top N and Others</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/kpi.htm" class="xref">Visualize Key Progress Indicators</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>Sometimes you not only want to depict the magnitude of some value, but also the relative ranking of all the members of your dimension. Showing the top ten sales people or demonstrating the under-performing states use a ranking chart.</p>
                                <p>Ranking charts are usually bar charts that integrate rank calculations, top n sets, or key progress indicators.</p>
                                <h4>What types of question can this chart answer?</h4>
                                <ul>
                                    <li>How many people are under-performing in the company?</li>
                                    <li>How much revenue is generated by our top ten customers?</li>
                                    <li>What is the value of our ten lowest revenue properties?</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="parttowhole">Part-to-Whole</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/whatchart_parttowhole_header.png" alt="A treemap shows how much of a whole an individual part takes up.">
                                </p>
                                <h4>Related topics</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/buildexamples_pie.htm" class="xref">Build a Pie Chart</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/buildexamples_treemap.htm" class="xref">Build a Treemap</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/qs_area_charts.htm" class="xref">Create an Area Chart</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/viewparts_marks_stacking.htm" class="xref">Stack Marks</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>Part-to-Whole charts show how much of a whole an individual part takes up. For example, if you are showing how much each region contributes to overall sales, or how expensive each different shipping mode is for an individual product, you would use a part to whole chart.</p>
                                <p>Part-to-Whole charts can be pie charts, area charts, stacked bar charts, or treemaps.</p>
                                <h4>What types of question can this chart answer?</h4>
                                <ul>
                                    <li>How much does this value contribute to the total?</li>
                                    <li>How does the distribution of costs change each year?</li>
                                    <li>Do different items contribute different amounts to sales by region?</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="spatial">Spatial</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/whatchart_spatial_header.png" alt="A map chart shows geographical patterns.">
                                </p>
                                <h4>Related topics</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/maps_howto_simple.htm" class="xref">Build a Simple Map</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/maps_howto_symbol.htm" class="xref">Create  Maps that Show Quantitative Values in Tableau</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/maps_howto_pointdistribution.htm" class="xref">Create Maps that Highlight Visual Clusters of Data in Tableau</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>Spatial charts can precise locations and geographical patterns in your data. Showing the airport terminals with the most foot traffic or a map of all sales across the country are examples of spatial maps.</p>
                                <p>Spatial maps include filled maps,  point distribution maps, symbol maps, and density maps.</p>
                                <h4>What types of question can this chart answer?</h4>
                                <ul>
                                    <li>Which city has the highest sales?</li>
                                    <li>How far from distribution centers are our customers?</li>
                                    <li>How many people arrive at which gate?</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="flow">Flow</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/maps_build9.png" alt="Line group in a spider map.">
                                </p>
                                <h4>Related topics</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/maps_howto_origin_destination.htm" class="xref">Create Maps that Show Paths Between Origins and Destinations in Tableau </a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/maps_howto_flow.htm" class="xref">Create Maps that Show a Path Over Time in Tableau</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>Flow charts can be maps that convey movement over time, such as Sankey diagrams. Flow maps include path over time and path between origin and destination charts.</p>
                                <h4>What types of question can this chart answer?</h4>
                                <ul>
                                    <li>What is the longest shipping route?</li>
                                    <li>How long are people lingering around gates?</li>
                                    <li>What are the bottlenecks to traffic in the city?</li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Related resources

For related content and examples of different types of visualizations you can create with Tableau, see:

- [Build Common Chart Types in Data Views](https://help.tableau.com/current/public/desktop/en-us/dataview_examples.htm) and [Build Advanced Chart Types](https://help.tableau.com/current/public/desktop/en-us/analytics_howtos.htm) in Tableau help.
- [Which Chart or Graph is Right for You?](https://www.tableau.com/learn/whitepapers/which-chart-or-graph-is-right-for-you) whitepaper on the Tableau website. Use your tableau.com account to sign in.
- [Visual Vocabulary](https://public.tableau.com/views/VisualVocabulary/VisualVocabulary) on Tableau Public by Tableau Visionary [Andy Kriebel](https://www.theinformationlab.co.uk/2018/08/31/visual-vocabulary/) (also see [Andy's blog](http://www.vizwiz.com/2018/07/visual-vocabulary.html)).

Also see these free videos and presentations:

- Andy Cotgreave's [Best of the Tableau Web](https://www.tableau.com/about/blog/contributors/andy-cotgreave-2) and other blog posts on tableau.com.
- [Secrets of Visual Analytics](https://www.tableau.com/learn/series/secrets-of-visual-analytics) This four-part, on-demand webinar series introduces how to use Tableau for visual analytics. Use your tableau.com account to sign in.
- [Travel Tips for Your Visual Analysis Journey](https://youtu.be/qF5_OKiXplc) (50 minutes) video presentation from Tableau Conference.