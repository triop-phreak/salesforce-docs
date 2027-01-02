---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 383f26080a15701302f1f6922af515b7d4ab7baddb0d1e7ac5db7abd3fb6260d
title: "Step 6: Build a dashboard to show your insights"
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/guides/get-started-tutorial/get-started-tutorial-build.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/en-gb/get-started-tutorial-build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79a824a7918e021bb970392caa24d813117134f23ec993c25040d5d9840626d5
description: "Tutorial step 6: build a dashboard to show your insights and add interactivity."
---
[Skip to main content](#main-content)

# Step 6: Build a dashboard to show your insights

You’ve created four worksheets, and they're communicating important information that your boss needs to know. Now you need a way to show the negative profits in Tennessee, North Carolina and Florida and explain some of the reasons why profits are low.

To do this, you can use dashboards to display multiple worksheets at once, and – if you want – make them interact with one another.

For related resources and videos, see [Building Dashboards in Tableau Desktop](https://www.tableau.com/en-gb/node/106947?playlist=509089).

## Set up your dashboard

You want to emphasise that certain items sold in certain places are doing poorly. Your bar graph view of profit and your map view demonstrate this point nicely.

1. Click the **New dashboard** button.
    
    ![The New Dashboard icon](/tableau/current/en-gb/guides/get-started-tutorial/en-gb/Img/gs_Build1.png)
2. In the **Dashboard** pane on the left, you'll see the sheets that you created. Drag **Sales in the South** to your empty dashboard.
3. Drag **Profit Map** to your dashboard, and drop it above the Sales in the South view.

Your dashboard will update to look like this:

![A dashboard with the Profit Map and the Sales in the South sheets](/tableau/current/en-gb/guides/get-started-tutorial/en-gb/Img/gs_Build2.png)

Now you can see both views at once!

But sadly, the bar chart is a bit squished, which isn’t helping your boss understand your data.

## Arrange your dashboard

It's not easy to see details for each item under **Sub-Category** from your Sales in the South bar chart.

Resolving this issue will give you more room to communicate the information you need.

1. On Sales in the South, right-click on a value in the **Category** column header, and clear **Show header**.
    
    ![A menu that has Show Header selected](/tableau/current/en-gb/guides/get-started-tutorial/en-gb/Img/gs_Build3.png)
2. On Sales in the South, right-click on the header Order Date / Sub-Category and select Hide Field Labels for Columns.
    
    ![The menu for column field labels](/tableau/current/en-gb/guides/get-started-tutorial/en-gb/Img/gs_build4.png)
    
    You've now hidden unnecessary information from your dashboard while preserving the breakdown of your data. The extra space makes it easier to see data on your dashboard, but let's freshen things up even more.
3. Right-click the **Profit Map** title and select **Hide Title**.
    
    The title Profit Map is hidden from the dashboard and even more space is created.
4. Repeat this step for the **Sales in the South** view title.
5. Each time you brought out a sheet, its filters came too. This means there are duplicate filters showing. Select the first **Sub-Category** filter card on the right side of your view, and at the top of the card, click the **Remove** icon ![The Remove From Dashboard icon](/tableau/current/en-gb/guides/get-started-tutorial/en-gb/Img/gs_build5.png).
6. Repeat this step for the second **Sub-Category** filter card and one of the **Year of Order Date** filter cards.
7. Click on the **Profit colour legend** and drag it from the right to below Sales in the South.
8. Finally, select the remaining **Year of Order Date** filter, click its drop-down arrow, and then select **Floating**. Move it to the white space in the map view. In this example, it is placed just off the East Coast, in the Atlantic Ocean.

Try selecting different years on the Year of Order Date filter. Your data is quickly filtered to show that state performance varies year by year. That's nice, but it could be made even easier to compare.

10. Click the drop-down arrow at the top of the **Year of Order Date** filter, and select **Single Value (Slider)**.

Your view updates to look like this:

![A dashboard with the Profit Map and Sales in the South sheets with fewer column headers and filters](/tableau/current/en-gb/guides/get-started-tutorial/en-gb/Img/gs_build6.png)

Learn more: Differentiate Floating vs. Tiled objects on a dashboard

Objects on a dashboard can be set to either **Tiled** or **Floating**.

Tiled items are automatically sized to the zone you drop them in. Floating items can be moved and sized freely from other objects on the dashboard. If you want, you can even have both floating and tiled items on the same dashboard.

**More on Arranging your Dashboard** in the Learning Library (in the top menu).

Now your dashboard is looking really good! Now, you can easily compare profit and sales by year. But that’s not so different from a couple pictures in a presentation – and you're using Tableau! Let's make your dashboard more engaging.

Check your work! Watch "Arrange your dashboard" in action

_Click the image to replay it_  

**Note**: Details in this gif may not match exactly what's on your screen.

## Add interactivity

Wouldn't it be great if you could view which sub-categories are profitable in specific states?

1. Select **Profit Map** in the dashboard, and click the **Use as filter** icon ![The Use as Filter icon](/tableau/current/en-gb/guides/get-started-tutorial/en-gb/Img/gs_build7.png) in the upper right corner.
2. Select a state within the Southern region of the map.
    
    The Sales in the South bar chart automatically updates to show just the sub-category sales in the selected state. You can quickly see which sub-categories are profitable.
3. Click an area of the map other than the coloured Southern states to clear your selection.

You also want viewers to be able to see the change in profits based on the order date.

5. Select the **Year of Order Date** filter, click its drop-down arrow, and select **Apply to Worksheets** > **All Using This Data Source**.

Explore state performance by year with your new, interactive dashboard!

Check your work! Watch "Add interactivity" in action

Here, we filter Sales in the South to only items sold in North Carolina, and then explore year by year profit.

_Click the image to replay it_  

**Note**: Details in this gif may not match exactly what's on your screen.

## Rename and go

You show your boss your dashboard, and she loves it. She's named it "Regional Sales and Profit," and you do the same by double-clicking the **Dashboard 1** tab and typing **Regional Sales and Profit**.

In her investigations, your boss also finds that the decision to introduce machines in the North Carolina market in 2025 was a _bad idea_.

Your boss is glad she has this dashboard to explore, but she also wants you to present a clear action plan to the larger team. She asks you to create a presentation with your findings.

Good thing you know about stories in Tableau.

Continue to [Step 7: Build a story to present](https://help.tableau.com/current/guides/get-started-tutorial/en-gb/get-started-tutorial-story.htm).