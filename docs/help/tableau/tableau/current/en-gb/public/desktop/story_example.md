---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d633a744d9a3d97cd57b3d67ffdc7abc32072b2d298db1fff4173f414597755e
title: Example – A Story That Examines a Trend
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/story_example.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/story_example.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6541e79468f22475085a8ca96f5d908e22599fe5228e1237a3cb94d04edb2159
description: Walk through building a story that examines an earthquake trend.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Example - A Story That Examines a Trend

The example in this article walks you through building a story about earthquake trends over time.

The story feature in Tableau is a great way to showcase this type of analysis because it has a step-by-step format which lets you move your audience through time.

Rather than showing you how to create all the views and dashboards from scratch, this example starts from an existing workbook. What you'll do is pull the story together. To follow along and access the pre-built views and dashboards, download the following workbook from Tableau Public: [An Earthquake Trend Story](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/EarthquakeTrendStory2/Finished-Earthquakestory).

## Frame the story

A successful story is well-framed, meaning its purpose is clear. In this example, the story's purpose is to answer the following question: Are big earthquakes becoming more common?

There are several approaches you could take – see [Best Practices for Telling Great Stories](https://help.tableau.com/current/public/desktop/en-gb/story_best_practices.htm) for a list – but the one used here as an overall approach is Change over Time, because it works especially well for answering questions about trends. As you build the story you'll notice that other data story types, such as Drill Down and Outliers, are blended in to support the overall approach.

## Build the story

### Create a story worksheet

1. Use Tableau Desktop to open the Earthquake Trend Story workbook that you downloaded.
    
    If you also have Tableau Server or Tableau Cloud and you want to do your authoring on the web instead of in Tableau Desktop, publish the workbook to your Tableau server, click Workbooks, select the workbook, then under Actions choose Edit Workbook.
    
    Once you open the workbook, you'll see that it has three dashboards. You'll be using those dashboards to build your story. The workbook also has a finished version of the story.
    
    **Tip**: To see the individual views that are in a dashboard, right-click the dashboard's tab and select Unhide all Sheets.
2. Click the New Story tab.
    
    ![New Story Icon.](/tableau/current/en-gb/public/desktop/en-gb/Img/story_new_story.png)
    
    Tableau opens a new worksheet as your starting point.
    
    ![A blank canvas for a story point in Tableau.](/tableau/current/en-gb/public/desktop/en-gb/Img/story_example_new_sheet.png)
3. Right-click the Story 2 tab, choose Rename Sheet, and type Earthquake story as the worksheet name.

### State the question

Story titles are in view at all times and they're a handy way to keep your story's purpose in the spotlight. By default, Tableau uses the worksheet name as the story title. In Tableau Desktop you can override that by doing the following:

1. Double-click the title.
2. In the Edit Title dialog box, replace <Sheet Name> with the following:
    
    **Are big earthquakes on the rise?**
3. Click OK.
    
    If you're authoring in Tableau Server or Tableau Cloud, the story tab is the only place where you can change the title.

### Start big

To help orient your audience, the first story point you create will show the broadest possible viewpoint – all earthquakes, across the entire planet.

1. On the Story pane, double-click Map dashboard to place it on the story sheet. If you're using Tableau Desktop, you can also use drag-and-drop to add views and dashboards to a story sheet.
    
    ![A map with filters set to display earthquakes from 27 November 1981 with a 4.000 magnitude.](/tableau/current/en-gb/public/desktop/en-gb/Img/story_example_point1.png)
    
    Notice how there's a horizontal scroll bar and the legend isn't fully displayed.
    
    ![A horizontal scroll bar where the legend isn't fully displayed.](/tableau/current/en-gb/public/desktop/en-gb/Img/story_example_not_fitting.png)
    
    There's a special setting you can use on your dashboards to prevent this from happening.
2. Select Map dashboard and under Size on the Dashboard pane, select Fit to Earthquake story. This setting is designed to make dashboards the perfect size for a story.
    
    ![A dropdown menu that offers both preset and custom size options.](/tableau/current/en-gb/public/desktop/en-gb/Img/story_example_fittostory.png)
    
    Look at the Earthquake story again. You see that its size has been adjusted and the scroll bars are gone.
3. If you're using Tableau Desktop, add a description for this story point, such as _Exactly 131,834 earthquakes of magnitude 4.0 or greater have been recorded since 1973_.
4. Add caption text by clicking the area that reads Write the story point description text here.
5. Click Update on the caption to save your changes to the story point.
    
    ![A global map pinpointing the locations of seismic events registering a magnitude of 4.0 or higher.](/tableau/current/en-gb/public/desktop/en-gb/Img/story_example_story_update.png)

### Drill down

Just like the plot of a good novel needs to move the action along, so does a data story. Starting with your next story point, you'll use the drill-down technique in order to narrow down the scope of the story and keep the narrative moving.

1. To use your first story point as a baseline for your next, click Duplicate under New Storypoint on the left.
    
    ![A "Story" menu empowers you to craft a new Storypoint or select from existing dashboards.](/tableau/current/en-gb/public/desktop/en-gb/Img/story_example_duplicate.png)
2. Change the Magnitude filter to 7.000 – 9.100 so that the map filters out smaller earthquakes. The map pans to show the Pacific ‘[Ring of Fire](https://earthquake.usgs.gov/learn/gloss)’, where the majority of the large earthquakes occurred.
3. Add a caption, such as _About two quakes each year qualify as ‘major’_
4. If you're using Tableau Desktop, edit the description to describe what you've done in this story point. For example: _Out of over 130,000 earthquakes since 2004, only 174 were of magnitude 7.0 or greater – about two major earthquakes each year. But many people wonder, "Are earthquakes happening more often?"_
5. Click Update in the story toolbar above the caption to save your changes.
    
    ![Process to add a story point to the story sheet.](/tableau/current/en-gb/public/desktop/en-gb/Img/story_earthquake2.png)

In the next story point, you're going to drill down further, narrowing the story's focus so that a specific type of earthquake – the ‘megaquake’ – comes into view.

1. Click Duplicate in your second story point to use it as the baseline for your third story point.
2. Change the Magnitude filter to 8.000 – 9.100 so that the map filters out everything except the megaquakes.
3. Add the caption and description text.
    
    - Caption: _These megaquakes have drawn a lot of attention_
    - Description (Tableau Desktop only): _Recent megaquakes of magnitude 8.0 and higher have often caused significant damage and loss of life. The undersea megaquakes near Indonesia and Japan also caused tsunamis that have killed many thousands of people._
4. Click Update to save your changes.
    
    ![A world map displaying sixteen earthquakes of magnitude 8.0 or greater.](/tableau/current/en-gb/public/desktop/en-gb/Img/story_earthquake3.png)

### Highlight outliers

In the next two story points, you're going to further engage your audience by examining data points at the far end of the scale: the two most deadly earthquakes in recent history.

1. As you've done before, use Duplicate to create a new story point as your starting point.
2. Adjust Magnitude to 9.000–9.100 and you'll see just two data points.
3. Select one of the marks, such as the Indian Ocean earthquake and tsunami of 2004 that had a magnitude of 9.1.
4. Use the pan tool on the maps menu to centre it in your story point.
    
    ![A world map with the pan function highlighted.](/tableau/current/en-gb/public/desktop/en-gb/Img/story_earthquake4.png)
5. Add caption and description text. For example:
    
    - Caption: _The Indian Ocean earthquake and tsunami of 2004_
    - Description (Tableau Desktop only): _The 2004 Indian Ocean earthquake was an undersea megathrust earthquake that occurred on 26 December 2004. It is the third largest earthquake ever recorded and had the longest duration of faulting ever observed, between 8.3 and 10 minutes._
6. Click Update to save your changes.
7. Repeat the preceding steps for the Japanese earthquake and tsunami of 2011, using the following as caption and description text.
    
    - Caption: _The Japanese earthquake and tsunami of 2011_
    - Description (Tableau Desktop only): _The 2011 quake off the coast of Tõhoku was a magnitude 9.0 undersea megathrust earthquake. It was the most powerful known earthquake ever to have hit Japan, and the 5th most powerful earthquake ever recorded._
    
    Notice that you've already created a compelling visual story using just a single dashboard – all by filtering the data and zooming and panning the map.
    
    ![A visual representation of the 2011 Tōhoku earthquake, which struck off the eastern coast of Honshu, Japan, with a magnitude of 9.0.](/tableau/current/en-gb/public/desktop/en-gb/Img/story_earthquake5.png)
    
    We still haven't answered the key question, however: Are big earthquakes on the rise? The next story points will dig in to that angle.

### Show a trend

In the next story point, you'll switch to a line chart (the Timeline dashboard) to show your audience a trend you spotted when you were initially creating views and dashboards.

1. Switch from the story you're building to Timeline dashboard.
    
    ![story with Timeline dashboard highlighted.](/tableau/current/en-gb/public/desktop/en-gb/Img/story_example_switch.png)
2. On the Timeline dashboard, set size to Fit to Earthquake story.
3. Go back to your story and click Blank to create a fresh story point.
4. Double-click the Timeline dashboard to add it to your story sheet.
    
    More earthquakes are being reported over time since 1973. In fact, it's increased significantly!
5. Add a caption, such as: _More and more earthquakes are being detected_
6. Use Drag to add text to add a description of the trend (Tableau Desktop only): _Since 1973, there's been a steady increase in the number of earthquakes recorded. Since 2003, the trend has accelerated._
    
    ![A line graph depicting the consistent rise in the count of earthquakes documented since 1973.](/tableau/current/en-gb/public/desktop/en-gb/Img/story_earthquake6.png)

### Offer your analysis

From your earlier work in this story with the **Map dashboard** you know that there are regional differences in earthquake frequency. In your next story point, you'll pull in the Timeline by region dashboard, which breaks out earthquakes by region, and adds trend lines, which help reduce the variability in the data.

1. Click Blank to create a new story sheet.
2. Double-click the Timeline by region dashboard to the story sheet. The APAC region clearly stands out.
3. Add a caption then use Drag to add text to add a comment that points out the large number of earthquakes in the APAC region.
    
    - Caption: _Especially on the eastern side of the Pacific Rim_
    - Description (Tableau Desktop only): _A rough categorisation of earthquakes into geographic regions (by longitude) shows that the most significant increase in recorded earthquakes has occurred around the Pacific Rim._
    
    ![A line chart depicting the frequency of earthquakes across various global regions from 1974 to 2012.](/tableau/current/en-gb/public/desktop/en-gb/Img/story_earthquake7.png)

### Answer the question

Thus far, your data story has concluded that earthquake frequency in the Pacific Rim has increased since 1973, but your original question was about whether big earthquakes are becoming more frequent.

To answer this question, in your final story point, you'll filter out weaker earthquakes and see what the resulting trend line is.

1. Click Duplicate to create a new story sheet.
2. Set the Magnitude filter to 5.000–9.100. Notice how the trend lines have flattened out but there's still a slight increase.
3. Add a caption then use Drag to add text to add your answer to the story point.
    
    Caption: _But the trend in big quakes is not as clear_
    
    Description (Tableau Desktop only): _It appears that big earthquakes are increasing slightly. There should be more investigation, however, on whether this trend is real or the result of a small number of exceptionally strong recent earthquakes._
    
    ![A line chart of earthquake occurrences from 1974 to 2012.](/tableau/current/en-gb/public/desktop/en-gb/Img/story_earthquake8.png)
    
    As is often the case with a data story, the story ends with additional questions.
    
    Yes, there's a trend, but it's slight. More big earthquakes (magnitude 5.000 - 9.100) have been reported in recent years, especially in the Asia-Pacific region, but could that be natural variation? That might be a good topic for another story.