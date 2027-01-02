---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd82a9040ff8a9bd388c324943b9961837f81b3d5e72eb64192a9f484e59a449
title: Visual Best Practices
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_visual_best_practices.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_visual_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebfffd4e6529ebed09691dbb9bc531e0a10c7f8e38b801e9c2e5a123364d9c02
description: Blueprint visual best practices for chart choice, layout, color, titles, and tooltips that drive action.
---
[Skip to main content](#main-content)

# Visual Best Practices

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

Visual best practices are key to developing informative visualizations that drive your audience to act. A dashboard is successful when people can easily use it to derive answers. Even a beautiful dashboard with an interesting data source could be rendered useless if your audience can't use it to discover insights.

Think not just as an analyst but also as a designer and consumer. Dashboards should have interactive elements that are discoverable and predictable, follow a sensible, logical layout, and have a simplified design that makes complex decisions easier. It's important not to assume that people automatically know what it takes to communicate clearly and effectively with data. Here are a few whitepaper links to share on your enablement intranet:

- [Visual Analysis Guidebook](https://www.tableau.com/learn/whitepapers/tableau-visual-guidebook)
- [Which Chart or Graph Is Right for You?](https://www.tableau.com/learn/whitepapers/which-chart-or-graph-is-right-for-you)
- [Good Enough to Great](https://www.tableau.com/learn/whitepapers/good-enough-great-quick-guide-better-data-visualizations)
- [Designing Efficient Workbooks](https://www.tableau.com/learn/whitepapers/designing-efficient-workbooks)

You can find a list of books by renowned data visualization experts in the appendix. Adding these whitepapers and books to the resources of your analytics community can lead to a deeper understanding and internalization of visual best practices.

## Audience

The best visualizations have a clear purpose and work for their intended audience. It's important to know what you are trying to say and who you are saying it to. Does your audience know this subject matter extremely well or will it be new to them? What kind of cues will they need? Thinking about these questions before you begin designing will help you create a successful dashboard. For example, you would present aggregated, summary-level data and KPIs to an executive audience rather than row-level transactions.

## Context

Make sure your views include context. Titles, captions, units, and commentary all help your audience to better understand your data view. Always strive to tell stories with your data and your visuals. Understand that good stories involve more than just data, and consider the following:

- Mind your aesthetics and know that what is effective is often affective. In other words, an effective view can create an emotional response and a genuine communication to your audience.
- Ensure that your views are stylistically consistent and pleasing to the eye. Your views are representative of who you are and what you care about.
- Use interactive elements that allow your audience to manipulate the data, ask and answer questions, and arrive at findings on their own. This helps to foster trust in your data.
- Make your views vivid and memorable. Pay attention to structure and context.

## Chart Choice

[Chart choice](https://www.tableau.com/learn/whitepapers/which-chart-or-graph-is-right-for-you) should depend on the question you're trying to answer or a specific insight you're trying to communicate. There's almost always a trade-off involved, with different chart types each having their own advantages and downsides. You should always ask yourself if your chosen chart type best conveys the message you're trying to share and if it can be easily understood by your audience. This table explains the chart types in Tableau's Show Me panel and when to use each. This should be published to your enablement intranet to educate new users.

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p>Chart</p>
                            </th>
                            <th>
                                <p>Description</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/en-us/Img/bp_visual_best_practices.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="A line chart with three lines.">
                                </p>
                            </td>
                            <td>
                                <p><b>Line</b> — View trends in data over time. </p>
                                <p>Examples: Stock price change over a five-year period, website page views during a month, revenue growth by quarter.<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/en-us/Img/bp_visual_best_practices_1.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="A bar chart with four bars.">
                                </p>
                            </td>
                            <td>
                                <p><b>Bar</b> — Compare data across categories. </p>
                                <p>Examples: Volume of shirts in different sizes, website traffic by origination site, percent of spending by department.<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/en-us/Img/bp_visual_best_practices_2.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="A heatmap with green and orange squares of various sizes.">
                                </p>
                            </td>
                            <td>
                                <p><b>Heat Map</b> — Show the relationship between two factors. </p>
                                <p>Examples: Segmentation analysis of target market, product adoption across regions, sales leads by individual rep.<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/en-us/Img/bp_visual_best_practices_3.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="A heatmap with three rows and two columns.">
                                </p>
                            </td>
                            <td>
                                <p><b>Highlight Table</b> — Provide detailed information on heat maps. </p>
                                <p>Examples: The percent of a market for different segments, sales numbers in a particular region, population of cities in different years.<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/en-us/Img/bp_visual_best_practices_4.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="A heatmap with blue and red rectangles of various sizes.">
                                </p>
                            </td>
                            <td>
                                <p><b>Treemap</b> — Show hierarchical data as a proportion of a whole.</p>
                                <p>Examples: Storage usage across computer machines, managing the number and priority of technical support cases, comparing fiscal budgets between years.<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/en-us/Img/bp_visual_best_practices_5.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="A grid with red and orange rectangles of various sizes.">
                                </p>
                            </td>
                            <td>
                                <p><b>Gantt</b> — Show duration over time. </p>
                                <p>Examples: Project timeline, duration of a machine's use, availability of players on a team.<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/en-us/Img/bp_visual_best_practices_6.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="A bar chart with 3 bars.">
                                </p>
                            </td>
                            <td>
                                <p><b>Bullet</b> — Evaluate performance of a metric against a goal. </p>
                                <p>Examples: Sales quota assessment, actual spending vs. budget, performance spectrum (great/good/poor).<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/en-us/Img/bp_visual_best_practices_7.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="A scatterplot with cross and circle shaped marks.">
                                </p>
                            </td>
                            <td>
                                <p><b>Scatterplot</b> — Investigate the relationship between different variables. </p>
                                <p>Examples: Male versus female likelihood of having lung cancer at different ages, technology early adopters' and laggards' purchase patterns of smart phones, shipping costs of different product categories to different regions.<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/en-us/Img/bp_visual_best_practices_8.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="A bar chart that displays a bell curve.">
                                </p>
                            </td>
                            <td>
                                <p><b>Histogram</b> — Understand the distribution of your data. </p>
                                <p>Examples: Number of customers by company size, student performance on an exam, frequency of a product defect.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/en-us/Img/bp_visual_best_practices_9.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="A world map with red and pink marks.">
                                </p>
                            </td>
                            <td>
                                <p><b>Symbol map</b> — Use for totals rather than rates. Be careful, as small differences will be hard to see.</p>
                                <p>Examples: Number of customers in different geographies.<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/en-us/Img/bp_visual_best_practices_10.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="An area map with red and pink regions.">
                                </p>
                            </td>
                            <td>
                                <p><b>Area map</b> — Use for rates rather than totals. Use sensible base geography.</p>
                                <p>Examples: Rates of internet-usage in certain geographies, house prices in different neighborhoods.<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/en-us/Img/bp_visual_best_practices_11.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="A box and whisker plot.">
                                </p>
                            </td>
                            <td>
                                <p><b>Box-and-Whisker</b> — Show the distribution of a set of a data. </p>
                                <p>Examples: Understanding your data at a glance, seeing how data is skewed towards one end, identifying outliers in your data.<br></p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Layout

How your audience "reads" your dashboard isn't a trivial consideration. Your dashboard's purpose is to help guide the reader's eye through multiple views in coordination and tell the story of each insight. Your dashboard needs a sensible "flow" and a logical layout of different pieces of information. The more you employ better dashboard design, your users will discover what's happening, why, and what's most important. Consider how you're guiding their eyes across the dashboard. Are you showing the user where to look next?

Design theory gives us plenty of advice on how best to succeed. Layout is a key component of any successful dashboard design. Here are a few concepts you want to think about when building visualizations:

- Newspaper or Z-layout — The most important content is put either at the top or the left of a visualization, as users move right and down for more specific content.
- White space — Using negative space (blank spots) and padding to delineate sections of your visualization—don't use thick "grid lines" as you would see in a table.
- Size — More important pieces of content (KPIs, summary visualizations, and so on) should be larger than other items.
- Device type — With device-specific dashboards you can create the optimum viewing experience on desktop, laptop, tablet, and phone.

## Color

Color is one of the most powerful aesthetic features because it's an attention-grabber. It's the first thing we notice, and it can immediately highlight specific insights or identify outliers, but it isn't an unlimited design resource.

Using color effectively is critical for producing quality data visualizations—color types (alerting vs highlighting), creating custom color palettes, and consistency—are key aspects to build into your standards.

The correct use of color is critical for producing coherent and impactful data stories. The key factors that should be taken in to consideration for any successful dashboard are:

- Managing color choices — The primary color(s) that make up most of your design should be a neutral color. Using techniques like grayscale, you maximize the possibility for contrast and visibility of your data driven points. Your extended colors—accents, emphasis, and alerts—should reflect the brand. Any extended color should be used sparingly to draw attention to key messages within the data.
- Color types — Understand when to use sequential, diverging, categorical, highlighting, or alerting color motifs.
- [Custom color palettes](https://help.tableau.com/current/pro/desktop/en-us/formatting_create_custom_colors.htm) — Build your own company palettes to bring a sense of uniformity and provide guide rails for new users.
- Consistency — Double-check your visualizations to make sure a color (e.g. red) doesn't mean three different things. Similar and repeated colors can imply a relation where one doesn't exist.
- Accessibility — Remember to account for color blindness in the design process.

## Titles & Subtitles

Titles are an easy way to make your dashboard more digestible for your audience. You add more context with subtitles that describe how to interact with the worksheet or dashboard. This is a powerful and simple way to make dashboards easier to navigate. In this example, the question pulls the audience in and then tells the audience how to answer the question using the dashboard.

![https://cdns.tblsft.com/sites/default/files/blog/4\_51.png](/tableau/current/en-us/blueprint/en-us/Img/bp_visual_best_practices_12.png)

Effective Title and Subtitle

Similarly, by changing your filter title to something more intuitive, you guide viewers through how to interact with a dashboard.

![https://cdnl.tblsft.com/sites/default/files/blog/2\_114.png](/tableau/current/en-us/blueprint/en-us/Img/bp_changing_your_filter_215x89.png)

Example of a Filter

## Tooltips

Tooltips guide the audience by highlighting important information. In this example, the County and State are highlighted through a bold effect and color change, and we don't have to partition our scatter plot further. We add important and related dimensions and measures in the tooltip. This helps save space and declutter the dashboard so our viewers can focus on gleaning insights instead of interpreting the visualization.

![https://cdnl.tblsft.com/sites/default/files/blog/7\_25.png](/tableau/current/en-us/blueprint/en-us/Img/bp_changing_your_filter_1.png)

Effective Tooltip

If the viewer notices something interesting in the tooltip, they can interact directly with the tooltip and watch the rest of the visualization come to life, highlighting related marks and outliers.

![https://cdnl.tblsft.com/sites/default/files/blog/8\_20.png](/tableau/current/en-us/blueprint/en-us/Img/bp_viewer_notices.png)

## Fonts

Typography is important. It can be tempting to use many font types and sizes in a dashboard. Don't do that; instead, define a clear hierarchy for your typography. In this example, there's a top, mid, and low-level font. The mid-level is blue to focus viewer attention. Color draws the eye to the most important level (which needn't necessarily be the top-level font).

![An example of top, mid, and low level fonts.](/tableau/current/en-us/blueprint/en-us/Img/bp_viewer_notices_1_422x279.png)

Top, Mid, and Low-Level Fonts (Courtesy of The Big Book of Dashboards)

Make sure that font selection is done to reinforce a visual hierarchy within your visualization through size, boldness, color, and type.

- Size — Larger elements convey importance as they catch the eye. Save your largest fonts for KPIs, titles, and so on
- Boldness — Bolder elements convey importance as they catch the eye. You can vary boldness throughout your visualization in conjunction with size. For example, your title and KPIs could both be 24pt font, but making your KPIs bold will "pop" them, allowing your audience to focus there first.
- Color — Generally it's good to stick with gray and black hues in your titles, text, and KPIs. You can "pop" your KPIs by giving them a color treatment, but you have to balance this with the other colors used in your visualization. Darker colors will draw the eye, so it's wise to lighten your titles so they don't compete for visual attention.

## Dashboard Size

By default, Tableau dashboards are set to use a fixed size. If you keep this setting, be sure to construct your visualization at the size which it will be viewed. You can also set Size to Automatic, so Tableau automatically adapts the overall dimensions of a visualization based on screen size. This means that if you design a dashboard at 1300 x 700 pixels, Tableau will resize it for smaller displays—and sometimes this results in scrunched views or scrollbars. The Range sizing feature is helpful for avoiding this.

![A dashboard shows settings for minimum and maximum size.](/tableau/current/en-us/blueprint/en-us/Img/bp_viewer_notices_2_163x265.png)

Dashboard Size Range

If you're using Tableau Desktop to create dashboards, you can also design for specific device layouts, so that on tablets, for example, your dashboard contains one set of views and objects, and on phones it shows another. See [Create Dashboard Layouts for Different Device Types](https://help.tableau.com/current/pro/desktop/en-us/dashboards_dsd_create.htm) for steps.

## Dashboard Interactivity

When designing a dashboard, you need to consider your audience, and how you can communicate to them that they can interact with the dashboard. Skilled users know to click and experiment, but new users may not have the knowledge or confidence. Your job is to help them make these decisions consciously, not by accident.

It's important to make any interactivity obvious to your audience—even by creating subtitles to instruct them to click or hover for more information. Add interactivity to your data using filters, tooltips, and [actions](https://help.tableau.com/current/pro/desktop/en-us/actions.htm). Filters are the most obvious way to interact with a dashboard. Users can also interact with your visualizations by selecting marks and hovering to see tooltips. The actions you set up can respond with navigation and changes in the view. This table enumerates the ways to create interactivity in your dashboards.

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p>Type</p>
                            </th>
                            <th>
                                <p>Description</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Highlighting &amp; Highlight Actions</p>
                            </td>
                            <td>
                                <ul style="list-style-type: disc;margin-left: 19pt;">
                                    <li style="list-style-type: disc;">Easily find data of interest while remaining within context. </li>
                                    <li style="list-style-type: disc;">See other marks with shared attributes.</li>
                                    <li style="list-style-type: disc;">Find related data across sheets.</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Filtering &amp; Filter Actions</p>
                            </td>
                            <td>
                                <ul style="list-style-type: disc;margin-left: 19pt;">
                                    <li style="list-style-type: disc;">Focus on data you want to analyze.</li>
                                    <li style="list-style-type: disc;">Control context of data.</li>
                                    <li style="list-style-type: disc;">Show relevant data and remove unnecessary data.</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Parameters</p>
                            </td>
                            <td>
                                <ul style="list-style-type: disc;margin-left: 19pt;">
                                    <li style="list-style-type: disc;">Explore what-if scenarios.</li>
                                    <li style="list-style-type: disc;">Customize your views.</li>
                                    <li style="list-style-type: disc;">Enhance dashboard flexibility.</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Sets &amp; Set Actions</p>
                            </td>
                            <td>
                                <ul style="list-style-type: disc;margin-left: 19pt;">
                                    <li style="list-style-type: disc;">Dynamically update the members of a set.</li>
                                    <li style="list-style-type: disc;">Compare parts to whole.</li>
                                    <li style="list-style-type: disc;">Drill down through hierarchies.</li>
                                    <li style="list-style-type: disc;">Update a calculation by interacting with data.</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Tooltips</p>
                            </td>
                            <td>
                                <ul style="list-style-type: disc;margin-left: 19pt;">
                                    <li style="list-style-type: disc;">Provide details on demand.</li>
                                    <li style="list-style-type: disc;">Keep your dashboard minimalistic.</li>
                                    <li style="list-style-type: disc;">Insert a viz in a tooltip.</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>URL Actions</p>
                            </td>
                            <td>
                                <ul style="list-style-type: disc;margin-left: 19pt;">
                                    <li style="list-style-type: disc;">Incorporate external content in a dashboard.</li>
                                    <li style="list-style-type: disc;">Provide more in-depth information on demand.</li>
                                    <li style="list-style-type: disc;">Link users to websites. </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Dashboard Navigation</p>
                            </td>
                            <td>
                                <ul style="list-style-type: disc;margin-left: 19pt;">
                                    <li style="list-style-type: disc;">Guide users through your workbook.</li>
                                    <li style="list-style-type: disc;">Direct users to additional content.</li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

When designing dashboards, consider how and why you incorporate interactivity into the dashboard. The following questions are helpful:

- Why does a viewer need to interact with the dashboard?
- What extras insight will be gained through the interactivity?

## Designing for Performance

When we talk about [performance](https://help.tableau.com/current/pro/desktop/en-us/performance_tips.htm), we mean the speed with which you can work in Tableau. That might mean the speed of data analysis—for example, if you work in Tableau Desktop on a large corporate database that takes forever in real time when you access it remotely. Or it might mean simply the speed of loading views or dashboards that you access on your desktop or from Tableau Server or Tableau Cloud.

Performance and efficiency should be treated as part of the design process—not as an afterthought. Responsiveness is an important success factor for end users when viewing reports and dashboards, so making your workbooks run as quickly as possible makes for happier users.

There are several factors that make a workbook "efficient." Some of these factors are technical and some more user-focused but in general an efficient workbook is:

- Simple — Is it easy to create the workbook and will it be easy to maintain in the future? Does it take advantage of the principles of visual analysis to clearly communicate the message of the author and the data?
- Flexible — Can the workbook answer multiple questions the users want to ask, or just one? Does it engage the user in an interactive experience or is it simply a static report?
- Fast — Does the workbook respond quickly enough for the users? This may mean time to open, time to refresh, or time to respond to interaction. This is a subjective measure, but in general we want workbooks to provide an initial display of information and to respond to user interactions within seconds.

The performance of a dashboard is impacted by the following:

- The visual design at both the dashboard and worksheet levels, e.g. how many elements, how many data points, use of filters and actions, and so on
- The calculations, e.g. what kind of calculation, where the calculation is performed, and so on
- The queries, e.g. how much data is returned, impact of custom SQL, and so on
- The data connections and underlying data sources.
- Some differences between Tableau Desktop and Tableau Server or Tableau Cloud.
- Other environmental factors, such as hardware configuration and capacity for Tableau Server.

For more information, see [Designing Efficient Workbooks](https://www.tableau.com/learn/whitepapers/designing-efficient-workbooks).

## Accessibility

To make your views accessible to as many people as possible—or if you work in an environment that is subject to US Section 508 requirements or other accessibility-related laws and regulations—you can use Tableau to build data views that conform to the Web Content Accessibility guidelines (WCAG 2.0 AA). This includes building views that are accessible to users who use screen readers, braille keyboards, keyboard-only navigation, and so on. Refer to [Build Data Views for Accessibility](https://help.tableau.com/current/pro/desktop/en-us/accessibility_overview.htm) for details. Additional resources are available on the ["FAQ: Accessibility" post](https://community.tableau.com/s/question/0D54T00000C6nsjSAB/faq-accessibility) in the Tableau Community forums.