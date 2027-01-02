---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd6135b437e0a0b1f632d1829e88d56e177a02d11ad07e4a5b5a8ddc3fce3a47
title: "Step 5: Drill down into the details"
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/guides/get-started-tutorial/get-started-tutorial-drilldown.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/en-us/get-started-tutorial-drilldown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 516f39982881e26895b42651f26617983a974c70cd648f21844e0eadee3888f0
description: "Tutorial step 5: drill down into details using a Top N filter and bar chart."
---
[Skip to main content](#main-content)

# Step 5: Drill down into the details

In the last step you discovered that Tennessee, North Carolina, and Florida have negative profit. To find out why, you decide to drill down even further and focus on what's happening in those three states alone.

## Pick up where your map view left off

As you saw in the last step, maps are great for visualizing your data broadly. A bar chart will help you get into the nitty-gritty. To do this, you create another worksheet.

1. Double-click **Sheet 3** and name the worksheet **Profit Map**.
2. Right-click **Profit Map** at the bottom of the workspace and select **Duplicate** . Name the new sheet **Negative Profit Bar Chart**.
3. In the Negative Profit Bar Chart worksheet, click **Show Me**, and then select **horizontal bars**.
    
    Show Me highlights different chart types based on the data you've added to your view.
    
    **Note:** At any time, you can click **Show Me** again to collapse it.

![Highlight of the horizontal bars chart in the Show Me menu](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/gs_Explore8.png)

You now have a bar chart again—just like that.

![A horizontal bars chart showing profits for states in the South region](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/gs_Explore9.png)

7. To select multiple bars on the left, click and drag your cursor across the bars between **Tennessee**, **North Carolina**, and **Florida**. On the tooltip that appears, select **Keep Only** to focus on those three states.
    
    ![A blue box showing three bars simultaneously selected](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/gs_Explore_click_and_drag.png)
    
    **Note:** You can also right-click one of the highlighted bars, and select **Keep Only**.
    
    Notice that an _Inclusions_ field for State is added to the **Filters** shelf to indicate that certain states are filtered from the view. The icon with two circles on the field indicates that this field is a set. You can edit this field by right-clicking the field on the **Filters** shelf and selecting, **Edit Filter**.

Now you want to look at the data for the cities in these states.

9. On the **Rows** shelf, click the **plus** icon on the **State** field to drill-down to the City level of detail.

There’s a lot of information here, so you decide to filter the view to the cities with the most negative profit.

Check your work! Watch steps 1-5 in action

_Click the image to replay it_  

**Note**: Details in this gif may not match exactly what's on your screen.

## Create a Top N Filter

You can use a Top N Filter in Tableau Desktop to limit the number of marks displayed in your view. In this case, you want to use the Top N Filter to focus on poor performers.

1. From the Data pane, drag **City** to the **Filters** shelf.
2. In the Filter dialog box, select the **Top** tab, and then do the following:

1. Click **By field**.
2. Click the **Top** drop-down and select **Bottom** to reveal the poorest performers.
3. Type **5** in the text box to show the bottom 5 performers in your dataset.

Tableau Desktop has selected a field (Profit) and aggregation (Sum) for the Top N Filter based on the fields in your view. These settings make sure that your view will show only the five poorest performing cities by sum of profit.

![The Top tab of the Filter \[City\] dialog box that is set to By field: Bottom 5](Img/gs_Explore12.png)

6. Click **OK**.

If this is supposed to be the bottom five cities, why are there six marks and a bar with positive profit? It looks like the positive profit bar is for Jacksonville, North Carolina and there's also a Jacksonville, Florida in the view. That's likely the problem and shows that the filters need adjusting.

This provides a great opportunity to explore filter logic and introduce the Tableau Order of Operations.

### Order of operations

The [Tableau Order of Operations](https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm), also known as the query pipeline, is the order that Tableau performs various actions such as applying filters.

Tableau applies filters in the following order. Note that the first two filters are on the data source and don't appear on the Filters card in the workbook.

![a flow chart showing the order of filters: Extract, data source, context, sets/conditional/top N/fixed LOD, dimensions, other LOD, blending, measure, forecasts/clusters/totals, table calc filters, trend/reference lines](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/order_of_operations_overall.png)

The order that you create filters in, or how they're arranged on the **Filters** shelf, doesn't change how they're evaluated. One way to change the order of operations is to make a later filter into a **context filter** because context filters are evaluated first.

#### Apply the order of operations

Time to stop and think about how the filters are defined. There are three fields on the **Filters** shelf: Region (a dimension filter), City (a top N filter), and _Inclusions (Country, State) (Country, State)_ (a set).

If you look at the order of operations again, set and top N filters are applied before dimension filters. Try forcing the City dimension filter to be first:

1. On the **Filters** shelf, right-click the **City** field and select **Add to Context**.
    
    The City field turns gray and moves to the top of the **Filters** shelf, but nothing changes in the view.

1. Click **Undo**.

Maybe it matters whether the set or the Top N filter is evaluated first.

1. On the **Filters** shelf, right-click the _Inclusions (Country, State) (Country, State)_ set and select **Add to Context**.

The _Inclusions_ set turns gray and moves to the top of the **Filters** shelf.

This time, the bars have changed, but there's still a positive profit bar for Jacksonville, North Carolina. If you toggle between undo and redo, you'll see that Miami, Florida is removed or added and Concord, North Carolina is added or removed. (Make sure you end with the _Inclusions_ set as a context filter.) So something changes when you filter the _Inclusions_ set first, but it doesn't solve the Jacksonvilles.

There are two things to address. (1) Miami and Concord jumping in and out of the view and (2) the two Jacksonvilles.

#### Resolve jumping marks

First, consider the Miami/Concord switch. This happens because if Concord has a larger negative profit than Miami, but Concord isn't in the _Inclusions_ set. If the bottom 5 is filtered first, Concord appears and Miami doesn't. If the set is filtered first, then Concord drops out and Miami appears.

![A bar chart of the six least profitable cities in the South, with only Concord in gray](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/gs_bottomfiveset.png)

But the parameters of the desired analysis built the _Inclusion_ set before asking for the bottom 5. Concord doesn't belong. That means the _Inclusions_ set filter needs to stay a context filter to force it up the order of operations and return Miami to the viz.

#### Remove extra marks

Next, the multiple Jacksonvilles. The Jacksonville, North Carolina mark is positive and doesn't belong. It should be excluded.

- If you try to right click on the word, the _label_ "Jacksonville" and exclude it, Tableau excludes the label—and both marks labeled Jacksonville.
- If you right click on the positive profit _mark_ and exclude it, Tableau excludes that specific combination of data—specifically Jacksonville, North Carolina.

So you need to eliminate the mark, not the label.

1. In the view, right click on the bar for Jacksonville, North Carolina and click Exclude.

You're left with five marks and you've found your least profitable cities in the conditions you specified.

![The filters shelf showing Inclusions at the top in gray, then filters for Region, City, and an Exclusion.](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/gs_finalfilters.png)

Now that you've focused your view to the least profitable cities, you can investigate further to identify the products responsible.

## Identify the troublemakers

You decide to break up the view by Sub-Category to identify the products dragging profit down. You know that the Sub-Category field contains information about products sold by location, so you start there.

1. Drag **Sub-Category** to the **Rows** shelf, and place it to the right of City.
2. Drag **Profit** to **Color** on the Marks card to make it easier to see which products have negative profit.
3. In the Data pane, right-click **Order Date** and select **Show Filter**.
    
    You can now explore negative profits for each year if you want, and quickly spot the products that are losing money.
    
    Machines, tables, and binders don’t seem to be doing well. So what if you stop selling those items in Jacksonville, Concord, Burlington, Knoxville, and Memphis?

![A horizontal bar chart that shows profitability for Sub-Category for the poorest performing cities](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/gs_Explore15.png)

## Verify your findings

Will eliminating binders, machines, and tables improve profits in Florida, North Carolina, and Tennessee? To find out, you can filter out the problem products to see what happens.

1. Go back to your map view by clicking the **Profit Map** sheet tab.
2. In the Data pane, right-click **Sub-Category** and select **Show Filter**.
    
    A filter card for all of the products you offer appears next to the map view. You'll use this filter later.
3. From the Data pane, drag **Profit** and **Profit Ratio** to **Label** on the Marks card.
    
    - To format the Profit Ratio as a percentage, right-click **Profit Ratio**, and select **Format**. Then, for **Numbers** in the **Default** section, choose **Percentage** and set the number of decimal places you want displayed on the map. For this map, we'll choose zero decimal places. Then close the format pane.
    
    Now you can see the exact profit of each state without having to hover your cursor over them.
4. In the Data pane, right-click **Order Date** and select **Show Filter** to provide some context for the view.
    
    A filter card for YEAR(Order Date) appears in the view. You can now view profit for all years or for a combination of years. This might be useful for your presentation.
5. Clear **Binders**, **Machines**, and **Tables** from the list on the Sub-Category filter card in the view.
    
    Recall that adding filters to your view lets you include and exclude values to highlight certain parts of your data.

As you clear each member, the profit for Tennessee, North Carolina, and Florida improve, until finally, each has a positive profit.

  
![The result of deselecting Binders, Machines, and Tables from the Sub-Category filter](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/gs_explore-deselect.png)

Hey, you made an interesting discovery!

Binders, machines, and tables are definitely responsible for the losses in Tennessee, North Carolina, and Florida, but not for the rest of the South. Do you notice how profit actually decreases for some of the other states as you clear items from the filter card? For example, if you toggle **Binders** on the Sub-Category filter card, profit drops by four percent in Arkansas. You can deduce that Binders are actually profitable in Arkansas.

You want to share this discovery with the team by walking them through the same steps you took.

11. Select **(All)** on the Sub-Category filter card to include all products again.

Learn more: More questions you could ask

You found that binders, machines, and tables were responsible for the negative profit in Tennessee, North Carolina, and Florida. What now?

You can continue exploring the data by answering the questions below. **Note:** If you use your view to explore these questions, undo any changes before continuing the Get Started tutorial.

- How are machine sales in Tennessee, North Carolina, and Florida? Are you selling a lot? If so, how is profit impacted?
- What other factors might be contributing to these results? Are retailers in the south selling products at a discount?
- What about table and binder sales?
- What happens to sales in Jacksonville, Miami, Burlington, Knoxville, and Memphis when you remove either machines, tables, or binders?
- But what about bookcases? Remember, in Step 2, we saw that bookcases were very unprofitable in other regions. Digging into those regions might reveal additional solutions.

Check your work! Watch "Verify your findings" in action

_Click the image to replay it_  

**Note**: Details in this gif may not match exactly what's on your screen.

Now you know that machines, tables, and binders are problematic products for your company. In focusing on the South, you see that these products have varying impacts on profit. This might be a worthwhile conversation to have with your boss.

Next, you'll assemble the work you've done so far in a dashboard so that you can clearly present your findings.

**More on working with maps and geographic roles** in the Learning Library (in the top menu).

Continue to [Step 6: Build a dashboard to show your insights](https://help.tableau.com/current/guides/get-started-tutorial/en-us/get-started-tutorial-build.htm).