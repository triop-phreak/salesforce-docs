---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 467eb1781bfed27d57e7f35cba818ed42856d21208fbd7b6328f6395daab7c31
title: Best Practices for Telling Great Stories
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/story_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/story_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0aa5bf55230fa0c4676539160b3136faba5451c6d2d73cc3fe6bd2802772b480
description: Best practices for telling great data stories in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Best Practices for Telling Great Stories

A good data story brings data and facts to life. Use this article for tips on best practices to use with Tableau's story points feature.

## What's your story's purpose?

Before you start to build your story, take some time to think about the purpose of your story and what you want your viewers' journey to be. Is it a call to action, is it a simple narrative, or are you presenting a case?

If you're presenting a case, decide whether you want to present data points that lead up to a conclusion at the end, or start with a conclusion then show the supporting data points. The latter approach works well for a busy audience.

Finally, sketching out your story first on paper or a whiteboard can help you quickly identify problems with your sequence.

## The seven types of data stories

When you use the story feature, you are building a sequence of points. Each point can contain a view, dashboard, or even just text. Some stories show the same view throughout the story, with text annotations and different filters applied to different points to support the narrative arc.

The following table describes seven different data story approaches you can take and provides an example for each. Each data story type is also illustrated in the [Data Story Examples Workbook](http://public.tableau.com/profile/ben.jones#!/vizhome/WorldPopulationDay/1_ChangeOverTime?:embed=y&amp;:display_count=yes) on Tableau Public. A single story can also use more than one approach—see [Example - A Story That Examines a Trend](https://help.tableau.com/current/pro/desktop/en-us/story_example.htm).

<table class="table--plain">
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>Data Story Type</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Description</b>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p style="text-align: center;">
                                    <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/story_best_practices_changeovertime.png" alt="A data story type that changes over time.">
                                </p>
                                <p style="text-align: center;">Change Over Time</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>What it does</b>: Uses a chronology to illustrate a trend.</p>
                                <p><b>Discussions it starts</b>: Why did this happen, or why does it keep happening? What can we do prevent or make this happen?</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p style="text-align: center;">
                                    <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/story_best_practices_drilldown.png" alt="A drill down data story type.">
                                </p>
                                <p style="text-align: center;">Drill Down</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>What it does</b>: Sets context so that your audience better understands what's going on in a particular category. </p>
                                <p><b>Discussions it starts</b>: Why is this person, place or thing different? How does the performance of this person, place, or thing compare?</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p style="text-align: center;">
                                    <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/story_best_practices_zoomout.png" alt="A zoom out data story type.">
                                </p>
                                <p style="text-align: center;">Zoom Out</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>What it does</b>: Describes how something your audience cares about relates to the bigger picture.</p>
                                <p><b>Discussion it starts</b>: How does something you care about compare to the bigger picture? What effect does one area have on the bigger picture?</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p style="text-align: center;">
                                    <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/story_best_practices_contrast.png" alt="A data story that shows contrast between two subjects.">
                                </p>
                                <p style="text-align: center;">Contrast</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>What it does</b>: Shows how two or more subjects differ.</p>
                                <p><b>Discussions it starts</b>: Why are these items different? How can we make A perform like B? Which area should we focus on and which area is doing fine?</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p style="text-align: center;">
                                    <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/story_best_practices_intersections.png" alt="An intersections data story type.">
                                </p>
                                <p style="text-align: center;">Intersections</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>What it does</b>: Highlights important shifts when one category overtakes another. </p>
                                <p><b>Discussions it starts</b>: What causes these shifts? Are these shifts good or bad? How do these shifts affect other aspects of our plan?</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p style="text-align: center;">
                                    <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/story_best_practices_factors.png" alt="A factors data story type.">
                                </p>
                                <p style="text-align: center;">Factors</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>What it does</b>: Explains a subject by dividing it into types or categories. </p>
                                <p><b>Discussions it starts</b>: Is there a particular category we should focus on more? How much do these items affect the metric we care about?</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <p style="text-align: center;">
                                    <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/story_best_practices_outliers.png" alt="An outliers data story type.">
                                </p>
                                <p style="text-align: center;">Outliers</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p><b>What it does</b>: Shows anomalies or where things are exceptionally different.</p>
                                <p><b>Discussions it starts</b>: Why is this item different?</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Keep it simple

A common error is trying to cram too many views and dashboards into a single story. The result is too many points for your viewers to take in.

The clarity of each story point is also important. Take a step back and consider your story from the perspective of someone who's never seen it. Every element should serve a purpose. If captions, titles, legends, or grid lines aren't necessary, get rid of them!

<table class="table--plain">
                    <tbody>
                        <tr>
                            <th style="text-align: center;">Before</th>
                            <th style="text-align: center;">After</th>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/story_best_practices_declutter_before.png" alt="A cluttered data story.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/story_best_practices_declutter_after.png" alt="A decluttered data story.">
                            </td>
                        </tr>
                    </tbody>
                </table>

## Use 'Fit to' in your dashboards

Dashboards are a common ingredient in Tableau stories. For dashboards that you plan to include in your story, you can use the Fit to option under Size on the Dashboard pane. It will resize your dashboard so that it's the right size for the story you're creating.

![A dropdown menu that lists fixed sizes for displaying your dashboard.](/tableau/current/en-us/pro/desktop/en-us/Img/story_fit_to_story.png)

## Plan for fast load times

The most wonderful story in the world won’t have much impact if it takes too long to load once it's published. People find long waits frustrating.

Filtering is a common culprit for slow load times. Although filters are effective in restricting the amount of data being analyzed, they also impact query performance. For example, Exclude filters tend to be slower than Keep Only filters. This is because Exclude filters load all of the data for a dimension instead of just what you want to keep. Knowing [Tableau's Order of Operations](https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm) can also shave time off your load times.

Some of the most critical performance decisions you make as an author begin before you even create your first view or story, in the data preparation stage. Take a moment to familiarize yourself with the data you’re working with. See [Know Your Data at the Database Level](https://help.tableau.com/current/pro/desktop/en-us/perf_data.htm) and [Test Your Data and Use Extracts](https://help.tableau.com/current/pro/desktop/en-us/perf_extracts.htm) in the Tableau Desktop online help for tips on what to look for and smart ways to work with your data.