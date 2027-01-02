---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8c3a722b3710d186954432375d7b0cafbfc89288b89f430cf01e34b99acd594
title: Actions and Dashboards
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/actions_dashboards.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/actions_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 845e03dbea20ba40d276b26f4793d56369b3095abb125cbc0a3a37e5e417ccbb
description: Configure dashboard actions to filter views, navigate sheets, and embed web pages from user interactions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Actions and Dashboards

Because a dashboard can contain multiple views, a single filter or highlight action can have broad impact. Dashboards can also contain web page objects, which you can target with interactive URL actions.

## Use a single view to filter other views in a dashboard

Imagine you have a dashboard that contains three views about profitability: a map, a bar chart, and a table of customer names. You can use a filter action to make one of the views in your dashboard, such as the map, control the filter action. When your users select a region in the map, the data in the other views is filtered so that it relates to just that region.

1. On the dashboard, select the view you want to use as a filter.
2. On the view's shortcut menu, select Use as Filter. You can perform the same action by clicking the Use as Filter icon ![A filter icon.](/tableau/current/en-gb/public/desktop/en-gb/Img/action_dashboards3.png).

![A map of the northeastern United States in Tableau with states colour-coded in blue and orange shown with the option to use a filter.](/tableau/current/en-gb/public/desktop/en-gb/Img/action_dashboards4.png)

You can also use filter actions to filter the data on a dashboard when the data comes from multiple data sources. For more information, see [Filtering Across Multiple Data Sources Using a Parameter](http://kb.tableau.com/articles/howto/filter-multiple-data-sources-using-parameter?lang=en-gb) in the Tableau Knowledge Base.

For more information about filter actions, see [Filter Actions](https://help.tableau.com/current/public/desktop/en-gb/actions_filter.htm).

## Use multiple views to filter other views in a dashboard

Just as you can use a single view to filter other views in a dashboard, you can also use multiple views as a filter. The trick isn’t only to use these views as filters, but to prevent them from being filtered themselves.

1. Create or open a dashboard that has at least three views.
    
    ![A map of the United States displays the total profit by state, while a table enumerates the top 25 customers by profit.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_dashboard_multifilter1.png)
2. Select the first view that you want to use as a filter (such as a map), and from its shortcut menu, select Use as Filter.
    
    ![A list of options for a map layer in a dashboard, including the options to use as filter, show page control and view toolbar.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_dashboard_multifilter2.png)
3. Open the same view's shortcut menu again and select Ignore Actions. This makes sure that other filter actions, including the one you'll create next, won’t affect this view.
    
    ![A list of options for a map in a dashboard, including the options to use as filter, show page control and view toolbar, with Ignore Actions highlighted.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_dashboard_multifilter3.png)
4. Repeat the steps 2 and 3 for any other views you want to use as a filter.

Now, selecting marks in these controlling views filters data in one or more detail views – all without affecting any other controlling views.

![A dashboard with a map of the United States is displayed with Illinois highlighted and a callout box providing customer information filtered by that state.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_dashboard_multifilter4.png)

## Navigate from one view to another view, dashboard or story

The Go to Sheet action enables users to switch to a related sheet by selecting a mark or a tooltip menu item.

**Note:** To navigate directly from one dashboard to another, without requiring users to interact with data, consider [the Navigation object](https://help.tableau.com/current/public/desktop/en-gb/dashboards_create.htm#Add_objects).

1. From your dashboard, select Dashboard > Actions.
2. In the Actions dialog box, click Add Action and then select Go to Sheet.
    
    ![Actions dialog box with option to Go to Sheet.](/tableau/current/en-gb/public/desktop/en-gb/Img/go-to-sheet-action-1.png)
3. Specify a name for the action. (If you choose to run the action by using a tooltip menu, the name you specify here is what the tooltip shows.)
    
    ![Add Sheet Navigation Option dialog box.](/tableau/current/en-gb/public/desktop/en-gb/Img/go-to-sheet-action.png)
4. Select a source sheet that will initiate the action.
5. Specify how people viewing your dashboard will run the action. Select or Menu are the best choices for a navigation action.
    
    If you choose Select, consider selecting Single-select only so users won't navigate away from the view when multiple marks are selected.
6. For the target sheet, select the navigation destination that appears when users click marks or tooltip menu items in the source sheet. Then click OK.

## Interactively show a web page in a dashboard (Create in Tableau Desktop)

To show interactive information from the web inside a dashboard, you can use a URL action with a web page object. For example, you have a dashboard that shows profits by country. In addition to showing the profit data in your dashboard, you also want to show supplemental information about the countries from a website.

**Tip:** To organise and target multiple web page objects in a dashboard, [rename them](https://help.tableau.com/current/public/desktop/en-gb/dashboards_organize_floatingandtiled.htm#Rename).

1. Drag a Web Page object onto your dashboard, and enter a URL.
    
    ![Dashboard objects menu with web page highlighted.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_dashboard_urlaction4.png)
2. From your dashboard, select Dashboard > Actions.
3. In the Actions dialog box, click Add Action and then select Go to URL.
4. Specify a name for the link. If you choose to run the action by using a menu, such as a menu option on a tooltip, the name you specify here is what appears.
    
    ![Dashboard add URL action with text entry box for naming the action.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_dashboard_urlaction1.png)
5. Under Source Sheets, select the view or data source that will initiate the action. For example, if you want the action to be initiated when a user clicks a link on a map's tooltip, select the map view.
6. Specify whether people viewing your dashboard will run the action on hover, select, or menu. For details, see [Running Actions](https://help.tableau.com/current/public/desktop/en-gb/actions_running.htm).
7. Enter the URL, starting with the http:// or https:// prefix, such as `http://www.example.com`.
    
    You can use field values as parameters in your URL. For example, if Country is a field used by a view in your dashboard, you can use `<Country>` as a parameter in your URL. For details, see [URL Actions](https://help.tableau.com/current/public/desktop/en-gb/actions_url.htm).
    
    ![Dashboard add URL action with text entry box for inserting the URL.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_dashboard_urlaction3.png)
8. For URL Target, select Web Page Object, and select the object you created in step 1.
    
    When you trigger the action, a web page automatically loads within the dashboard rather than opening a separate browser window.
    
    ![Dashboard with a link to a web page that directs to the Wikipedia entry on Brazil.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard2.png)