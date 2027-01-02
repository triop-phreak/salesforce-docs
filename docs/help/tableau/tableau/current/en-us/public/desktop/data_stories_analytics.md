---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35cd9b14d232753c5bc2c33f0f60a5241ab411c5991274fb88cb2453a66eef7f
title: "Configure Tableau Data Story Settings: Analytics"
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/data_stories_analytics.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/data_stories_analytics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7777e2c164915a4dfb23ffcf0791da5c7aa358562343eb057c8f08ef3d2347a
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Configure Tableau Data Story Settings: Analytics

**Important changes for Tableau Data Stories**

Tableau Data Stories were retired in Tableau Desktop, Tableau Cloud, and Tableau Server in January of 2025 (2025.1). With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/blog/tableau-pulse-and-tableau-ai).

Within your Tableau Data Story, you can choose which analytics to write about and when those analytics are written about. Different types of analytics are available depending on your story type and how many dimensions and measures your story has. However, analytics aren't currently supported for scatter plot story types. For more information, see [Choose the Right Story Type for Your Tableau Desktop Data Story](https://help.tableau.com/current/public/desktop/en-us/data_stories_story_types.htm).

## Configure analytics for your story

1. [Add a Tableau Data Story to a Dashboard](https://help.tableau.com/current/public/desktop/en-us/data_stories_create.htm).
2. From your dashboard, click the Settings icon at the top-left corner of your Data Story object.
3. In the Data Story dialog box, click the Analytics tab.
4. Click the switches to turn on different types of analytics.
5. For Segments and Trend line, expand Settings to set thresholds for performing those analytics.
6. Click Save.

## Understand different types of analytics

### Correlation

Use Correlation to identify true statistical correlations between two series. If you have more than two series, then all combinations are analyzed for correlations. For example, you might turn on Correlation to identify when two products are often purchased together.

### Clustering

Use Clustering to identify distinct groups of data points (clusters) using a single statistical analysis. For example, you might turn on Clustering to identify when a product is very popular in a specific geographic region.

### Distribution

Use Distribution to rank data points relative to each other using nonstatistical observations, such as mean, median, skew, etc. For example, you might turn on Distribution to identify which product has the highest profit ratio.

### Segments

Use Segments to highlight noteworthy changes to data points within a series. First, set the minimum percentage of change that you want to be written about in a segment. Changes that fall below your defined threshold aren't written about. For example, if you set your segment threshold for changes that are greater than 60%, then your story doesn't write about a trough in a time series that features a 30% decrease.

After you've set your threshold, choose whether to Apply formatting, and set the minimum percentage of change that you want formatted.

### Trend line

Use Trend line to calculate a linear best fit line and identify data that falls within a defined percentage of confidence. Data that has high variability has a lower confidence level than data that's more consistent, and that confidence level affects whether trend lines are written about. You can use trend lines for stories that have one dimension and one measure, or you can use trend lines in a drilldown. For more information about drilldowns, see [Configure Tableau Data Story Settings: Narrative](https://help.tableau.com/current/public/desktop/en-us/data_stories_narrative.htm).

Set the minimum percentage of confidence for your trend line. If you set your threshold at 95%, but a trend line could be drawn at 90% confidence, then your story doesn't write about trend lines. After you've set your threshold, choose whether to Apply formatting. Then set the minimum percentage of change that you want formatted.

Tableau Data Stories about trend lines communicate the absolute change over a period. The story written about your trend line varies depending on the level of verbosity you set for your story. If your story uses high verbosity, then your story writes about the R-squared value, which is a statistical concept that quantifies how well your data fits the trend line. For more information about verbosity settings, see [Configure Tableau Data Story Settings: Narrative](https://help.tableau.com/current/public/desktop/en-us/data_stories_narrative.htm).

Within the Trend line settings, you can also choose how many periods into the future for which you want your story to write predictions. When you use predictions, your story uses the slope and intercept of the trend line to calculate predicted values for future periods. The confidence of the prediction adds upper and lower bounds to the confidence threshold you set for trend lines. You can use predictions when your story has at least 30 data points that are linear.

### Volatility

Use Volatility to analyze standard deviations over time. For example, use Volatility when you want your story to write about values that fall outside the average range for your data.

## Break down how analytics are used to generate stories

At this point, you might be wondering how the analytics for different story types work. Let's take a look at an example for each story type and break down each sentence in the story.

### Understand analytics for discrete stories

Because continuous stories measure trends over time, Data Stories writes about performance, progression, averages, totals, streaks, volatility, segments, and predictions.

The following example of a continuous story is about sales per month:

![An example story with text insights about sales per month. The text in this image is transcribed in the following table.](/tableau/current/en-us/public/desktop/en-us/Img/data_stories_continuous_analytics.png)

<table style="border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1">
                    <col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Example story</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Story breakdown</b>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>Average Sales was <b>$47,858</b> across all <b>48</b> months.
</li>
                                    <li>The minimum value was <b>$4,520</b> (February 2014) and the maximum was <b>$118,448</b> (November 2017).</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">The first two sentences use average and range functions to write about the average, maximum, and minimum values across the period you're analyzing. </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>Sales increased by <b>489%</b> over the course of the series but ended with a downward trend, decreasing in the final month.</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">The third sentence is about overall performance of the measure over the period. For example, a sentence can be about whether sales increased, decreased, or trended differently during a specific period.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>The largest single increase on a percentage basis occurred in March 2014 (<b>+1,132%</b>). However, the largest single increase on an absolute basis occurred in September 2014 (<b>+$53,868</b>).</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">The fourth sentence uses progression analysis. This sentence writes about the largest increase and decrease based on the measure during the period using both a percentage basis and absolute basis.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>Of the <b>three</b> series, the strongest relationship was between Corporate and Home Office, which had a moderate positive correlation, suggesting that as one (Corporate) increases, the other (Home Office) generally does too, or vice versa.</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">This sentence is a <b>Correlation</b> insight. This type of analytic insight writes about notable correlations between different series in your data.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>Sales experienced cyclicality, repeating each cycle about every <b>12</b> months. There was also a pattern of smaller cycles that repeated about every <b>three</b> months.
</li>
                                    <li>Sales had a <b>significant positive peak between October 2014 ($31,453) and February 2015 ($11,951), rising to $78,629 in November 2014</b>.</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">This sentence is a <b>Segment</b> insight. This type of analytic insight writes about noteworthy increases and decreases over time.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <ul>
                                    <li>The <b>overall linear trend of the series rose at $902 per month</b> for an absolute change of <b>$42,394</b> over the course of the series. If this trend continued for the next one month, Sales is <b>predicted to be about $69,958</b>.</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">This sentence is a <b>Trend line</b> insight. This type of insight writes about how well trends fit your data with a certain percentage of confidence, and trend lines allow you to make predictions based on historic trends.</td>
                        </tr>
                    </tbody>
                </table>

### Understand analytics for discrete stories

Because discrete stories allow you to compare values and understand the distribution of the data, the story writes about distribution, averages, totals, and groupings or clusters across the data.

The following example of a discrete story is about sales by product:

![An example story with text insights about sales by product. The text in this image is transcribed in the following table.](/tableau/current/en-us/public/desktop/en-us/Img/data_stories_discrete_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1">
                    <col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Example story</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Story breakdown</b>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>Total Sales is <b>$2.3</b> million across all <b>17</b> products.</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">The first sentence calculates the total value of your measure.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>The Sales of <b>$2.3</b> million was driven by <u>Phones</u> with <b>$330,007</b>, <u>Chairs</u> with <b>$328,449</b>, and <u>Storage</u> with <b>$223,844</b>.</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">The second sentence writes about the dimension drivers. In this example, the dimension drivers are the products that contributed the most to total sales.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>The distribution is positively skewed as the average of <b>$135,129</b> is greater than the median of <b>$114,880</b>. 
</li>
                                    <li>Sales is relatively concentrated with <b>78%</b> of the total represented by <b>eight</b> of the <b>17</b> products (<b>47%</b>).</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">The third and fourth sentences analyze the distribution of the data. This analyzes the averages, medians, concentration of data (if any exist), and how the data is skewed. This helps identify how balanced these grouped variables are compared to one another.

</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>The top <b>two</b> products combine for over a quarter (<b>29%</b>) of overall Sales.</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">This sentence uses <span class="uicontrol">Clustering</span> to write about measures that can be grouped. This helps identify whether there are distinct groups that stand out in the data.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <ul>
                                    <li><u>Phones</u> (<b>$330,007</b>) is more than two times bigger than the average across the <b>17</b> products.</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">The final sentence writes about notable outliers.</td>
                        </tr>
                    </tbody>
                </table>

### Understand analytics for scatter plot stories

Scatter plot story types are best used to understand the relationship between two measures, and for that reason, scatter plot stories require 2–3 measures. The scatter plot analysis writes about the relationship (regression) between two measures, and it writes about groups (clusters) within the data, if they exist.

The following example of a scatter plot story is about profit and sales across a dimension:

![An example story with text insights about profit and sales. The text in this image is transcribed in the following table.](/tableau/current/en-us/public/desktop/en-us/Img/data_stories_scatter_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1">
                    <col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Example story</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Story breakdown</b>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>As quantity increased and profit increased, sales increased based on the data provided. Specifically, when quantity increased by <b>1</b>, sales increased <b>$49.55</b>, and when profit increased by <b>$1.00</b>, sales increased <b>$1.20</b>. 
</li>
                                    <li>Few customers deviated from this general relationship, indicating a good fit. 
</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">The first two sentences are powered by regression analytics. Regression shows how one measure affects another. Notice that in the first sentence, the story has identified a relationship between profit and sales.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>When organized into groups of similar profit, quantity and sales values, one distinct group stands out. There were <b>651</b> customers that had values of profit between <b>-$6,626</b> and <b>$1,488</b>, quantity between <b>2</b> and <b>122</b> and sales between <b>$4.83</b> and <b>$5,690</b>.</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">The third sentence is derived from clustering. Clustering analytics tries to identify key groups or clusters across all the variables in the data.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li><u>Tamara Chand</u>, <u>Raymond Buch</u>, and <u>Sanjit Chand</u>, among others were outliers with high profit and sales values. Sean Miller stood out with a low profit and high sales value. 

</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">The fourth sentence is written about outliers–values that fall significantly above or below the average.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <ul>
                                    <li>
The minimum value for profit is <b>-$6,626</b> (<u>Cindy Stewart</u>) and the maximum value is <b>$8,981</b> (<u>Tamara Chand</u>), a difference of <b>$15,608</b>. The average profit per customer is <b>$361</b> and the median is <b>$228</b>. </li>
                                    <li>The minimum value for quantity is <b>2</b> (<u>Anthony O'Donnell</u>) and the maximum value is <b>150</b> (<u>Jonathan Doherty</u>), a difference of <b>148</b>. The average quantity per customer is <b>47.76</b> and the median is <b>44</b>.</li>
                                    <li>The distribution of sales ranges from <b>$4.83</b> (<u>Thais Sissman</u>) to <b>$25,043</b> (<u>Sean Miller</u>), a difference of <b>$25,038</b>. The average sales per customer is <b>$2,897</b> and the median is <b>$2,256</b>.
</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">The remaining sentences for scatter plot stories use range and average analysis to write insights.</td>
                        </tr>
                    </tbody>
                </table>

### Understand analytics for percent of whole stories

Percent of whole story types are best for understanding what part of a whole a dimension or measure represents.

The following example of a percent of whole story is about sales by segment:

![An example story with text insights about sales by segment. The text in this image is transcribed in the following table.](/tableau/current/en-us/public/desktop/en-us/Img/data_stories_pie_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Example story</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Story breakdown</b>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>
                                        <p>Total SUM(Sales) is 2.3 million across all three entities.</p>
                                    </li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">The first sentence calculates the total value of your measure.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>
                                        <p>The SUM(Sales) of 2.3 million was driven by Consumer with 1.2 million, Corporate with 706,146 and Home Office with 429,653.</p>
                                    </li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">The second sentence writes about drivers. In this example, the drivers are segments that contributed the most to total sales.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <ul>
                                    <li>The minimum value is 429,653 (Home Office) and the maximum is 1.2 million (Consumer), a difference of 731,748, averaging 765,734.

</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">The final sentence analyzes the distribution of the data. </td>
                        </tr>
                    </tbody>
                </table>