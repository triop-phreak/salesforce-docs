---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e8cf0cac8b0fa6f3776e4473d4587ab6ca6a309c48caa6166f460a66c000ba6
title: View Acceleration
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/data_acceleration.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/data_acceleration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d93c20d432841bf9ba744ff0d7bb12c7224858ee0912a983d395911f06f579d3
description: Understand View Acceleration to precompute view queries, now retired in Tableau Cloud and Server.
products:
  - Tableau Server
---
[Skip to main content](#main-content)

# View Acceleration

**Important changes for Tableau View Acceleration and Data Acceleration**

Tableau's View Acceleration feature and Data Acceleration APIs are retired. These features were retired in Tableau Cloud in June 2026 and in Tableau Server version 2026.2.

Administrators and workbook owners who have Creator or Explorer licenses can accelerate workbooks on Tableau Server. Administrators can suspend individual views or turn off acceleration for their site. View Acceleration loads views faster by precomputing and fetching the workbook's data in a background process. There are two potential bottlenecks when loading a view:

1. Querying (fetching data from the data source).
2. Rendering (creating the visuals, such as drawing shapes or rendering a map).

The time it takes to load a workbook depends on the combined time it takes to do these two steps. However, not all views can be accelerated. View Acceleration improves the performance of the first step (querying). If the view is loading slowly for reasons other than querying, View Acceleration won't improve the workbook's performance.

When users create custom views on top of an accelerated view, the ten most used custom views are precomputed automatically. These accelerated custom views don't count against the view limit. Custom views that haven't been accessed in the last 14 days won't be accelerated. If you directly accelerate a custom view, both the original view and the custom view are accelerated.

## Accelerate your view

1. Sign in to a site on Tableau Server.
2. From the Home or Explore page, navigate to the view that you want to accelerate.
3. Choose the Accelerate icon, and select the switch to Accelerate.

![View Acceleration window](/tableau/current/en-us/server-linux/en-us/Img/view_acceleration.png)

**Note:** Toggling the Accelerate switch off prevents users from accelerating a view, but it doesn't remove the acceleration option from the view.

You can also accelerate views from the workbook page in one of three ways:

1. Select the desired view and choose Acceleration > On from the Actions menu.  
    ![Acceleration option from the Actions menu on the workbook page](/tableau/current/en-us/server-linux/en-us/Img/viewacc_3.png)
2. Select the More options(...) menu for the desired view and choose Acceleration > On.  
    ![Row level Acceleration option from the More options menu on the workbook page](/tableau/current/en-us/server-linux/en-us/Img/viewacc_2.png)
3. To accelerate all views in the workbook, choose Acceleration > On from the More options (...) menu.  
    ![Acceleration option from the More options menu on the workbook page](/tableau/current/en-us/server-linux/en-us/Img/viewacc_1.png)

**Note:** View Acceleration isn't available in Tableau Desktop.

## Understand why View Acceleration is unavailable, suspended, or ineffective

### View Acceleration is unavailable

There are a few scenarios in which acceleration isn't available for a view.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Issue</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Resolution</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The view doesn't have historical data for the time required to execute queries.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Every time a view loads, it takes a few minutes for the viz data to be available. For a newly created view, load the view and wait a few minutes before trying to accelerate it.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The historical time taken to execute queries for the view is less than 2 seconds.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Acceleration isn't supported for such views because acceleration won't significantly improve the performance of the view.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The view doesn't have embedded credentials.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">To precompute the data, Tableau needs to automatically connect to the data source in the background without any user interaction. As a result, View Acceleration is only supported for workbooks with embedded connection credentials.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The view has user-based functions, or the view has a data source with user-based functions.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Currently, Tableau doesn't support accelerating such views. Examples of user-based functions are USERDOMAIN() and USERNAME().</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The view's owner is inactive.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">To precompute the data, the owner must be an active user. Tableau doesn't support accelerating a view if its owner is inactive. <a href="https://help.tableau.com/current/server/en-us/owner.htm#change-the-owner-of-a-content-resource" target="_blank">Change the ownership</a> to an active user.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The view's data freshness policy is less than 2 hours.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Cost can be high for accelerating views that are refreshed so frequently, and Tableau doesn't want to overload your site performance. For more information, see <a href="https://help.tableau.com/current/server/en-us/data_freshness_policy.htm" target="_blank">Set a Data Freshness Policy</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">The site has reached the limit for the number of views that can be accelerated.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><a href="https://help.tableau.com/current/server/en-us/data_acceleration.htm#manage-view-acceleration-on-your-site" target="_blank">Update site settings</a> to increase the maximum number of views that can be accelerated, or choose No limit.</td></tr></tbody></table>

### View Acceleration is suspended

There are a few scenarios in which acceleration is suspended.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Issue</td>
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Resolution</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The view's acceleration was suspended.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/server/en-us/data_acceleration.htm#view-and-manage-accelerated-workbooks" target="_blank">Re-enable acceleration for the view</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">There are background acceleration jobs running to precompute the data for the view.</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p>If the jobs fail regularly, the view is auto suspended. The jobs may fail if:
</p>
                                <ul>
                                    <li>
                                A view's credentials have expired. <a href="https://help.tableau.com/current/server/en-us/manage_stored_credentials.htm#update-saved-credentials" target="_blank">Update the view's credentials</a>.

                                </li>
                                    <li>The owner of the view becomes inactive. <a href="https://help.tableau.com/current/server/en-us/owner.htm#change-the-owner-of-a-content-resource" target="_blank">Change the ownership</a> to an active user.

                            </li>
                                    <li>
                                The view's data source was deleted. Contact the view's owner to update the data source.
</li>
                                    <li>The job to precompute the data takes too long and times out. View Acceleration has a maximum runtime of 30 minutes. Contact the view's owner to optimize the workbook.

                            </li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

### View Acceleration is ineffective

View Acceleration reduces the time it takes to execute queries of a view. If the time taken to execute queries isn't the bottleneck for the viz load time, you won't notice a significant improvement in performance during a viz load. Likewise, a view usually has many queries. You can't accelerate queries with transient functions, such as now() or using relative date filters. If a view has a long-running query with transient functions, you won't notice an improvement in performance during a viz load.

## Refresh accelerated views

### Event based refresh of accelerated views

In workbooks that have an extract, all accelerated views are refreshed when the extract refresh completes. When a workbook is republished or renamed, all accelerated views in the workbook are refreshed.

### Schedule based refresh of accelerated views

Schedules for refreshing accelerated views can only be configured if a workbook has at least one live data source.

Accelerated views for workbooks utilizing live data sources are refreshed based on the workbook's data freshness policies. If there isn't a schedule set for refreshing the data, the default data freshness policy is used. For more information, see [Edit a workbook data freshness policy](https://help.tableau.com/current/online/en-us/data_freshness_policy.htm#edit-a-workbook-data-freshness-policy).

## Manage View Acceleration on your site

By default, View Acceleration is allowed.

1. Sign in to your site on Tableau Server.
2. From the left pane, choose Settings.
3. From the General tab, scroll to the View Acceleration section.
4. Select the check box to allow creators and explorers to accelerate views in their workbooks. Clear the check box to turn off View Acceleration for the site.  
    **Note:** Clearing the check box prevents users from accelerating views in their workbooks, but it doesn't remove the acceleration option from their views.
5. Enter the maximum number of views that can be accelerated for your site, or choose No limit.  
    ![View Acceleration settings](/tableau/current/en-us/server-linux/en-us/Img/admin_view_acceleration.png)

## Accelerate recommended views

Based on a workbook's query time and usage, Tableau sometimes recommends acceleration to improve the performance of slower and more popular views and dashboards. If acceleration is available for a view, users can recommend acceleration for a view once every 30 days.

When a user visits a view, they'll see the option to Recommend Acceleration to the site admin or workbook owner.

![View Acceleration window. Acceleration reduces initial loading time for views with long-running queries. Send a recommendation to the workbook owner to accelerate this view. Recommend Acceleration button](/tableau/current/en-us/server-linux/en-us/Img/view_acceleration_recommend.png)

When the site admin or workbook owner visits the same view, they'll see the option to accelerate the view, and they'll see how many users have recommended acceleration.

![View Acceleration window. Acceleration reduces initial loading time for views with long-running queries. Acceleration recommended by 1 viewer](/tableau/current/en-us/server-linux/en-us/Img/view_acceleration_recommended.png)

### Manage Views recommended for acceleration

As a site admin, you can see when Tableau has recommended acceleration for a view:

1. Sign in to your Tableau site.
2. From the left pane, choose Tasks.
3. From the Acceleration status column, check for views with a Recommended status. You can also use the Filter in the right-side pane to filter for views with a Recommended status.

Personalized recommendations for acceleration as a workbook owner or admin:

1. Sign in to your Tableau site.
2. From the top-right of the page, choose the account menu icon.
3. Select My Content.
4. Select the Performance tab.
5. From the Actions column, choose Accelerate.

## Automatically suspend acceleration to save resources

To conserve resources, administrators can automatically suspend acceleration for views that are consistently failing. Administrators can set a threshold for the number of times an acceleration task can fail per day, week, or month before the acceleration is automatically suspended.

1. Sign in to your Tableau site.
2. From the left pane, choose Settings.
3. From the General tab, scroll to the View Acceleration section.
4. Under Automatically suspend accelerated views to save resources, check Allow auto-suspension.
5. Enter the number of failed accelerations that occur in a time period before the view acceleration is suspended.
6. Select the time range to sample: day, week, or month.  
    For example, if you enter 25 as the number and Week as the time period, the view's acceleration will be suspended if the view fails more than 25 times in a 7-day period.
7. Choose Save.  
    
    ![Dialog for setting maximum number of failures for acceleration](/tableau/current/en-us/server-linux/en-us/Img/viewacc_4_Server.png)

## View and manage accelerated workbooks

1. Sign in to your Tableau site.
2. From the left pane, choose Tasks.
3. Select the Accelerated Views tab.
4. Choose the Actions menu (...) to Resume or Suspend Acceleration for the selected view or views.
![Accelerated Views tab from Tasks page](/tableau/current/en-us/server-linux/en-us/Img/admin_acceleration_tasks.png)

## Manage View Acceleration notifications

Administrators can manage whether to receive notifications for views that are automatically suspended.

1. Sign in to your Tableau site.
2. From the left pane, choose Settings.
3. From the General tab, scroll to the Manage Notifications section.
4. To receive notifications for views that are automatically suspended, check the box for View Acceleration.
5. Choose Save.

When views are automatically suspended, notifications are sent to site and server administrators. The notification includes information about why the view was suspended and the time that the view was suspended. Select the notification to go to the Accelerated Views tab of the Tasks page. From this page, administrators can filter the Acceleration Status to find views that were automatically suspended.

## Understand user context for precomputation

Precomputation for accelerated workbooks is performed with the user context of only one user. This user is either:

- The owner of the workbook (if there are no user filters in the workbook or data source, or if there are user filters on the data source but the data source is a published data source).  
    \-or-
- The user that was selected for thumbnail generation the last time the workbook was published (if there are user filters on the workbook and the data source isn't a published data source).

## Understand the cost of View Acceleration

Enabling this feature increases the computation load and number of jobs on Tableau Server backgrounder processes because View Acceleration fetches the required data from data sources in a background process. A background job to precompute the data of an enabled workbook is run if any of the following happen:

- The workbook and published data source are republished (this includes the web-authoring save).
- An extract used by the workbook is refreshed.

Administrators should consider those costs before enabling View Acceleration for many workbooks, or scheduling acceleration jobs too frequently.

- Workbooks that are being heavily edited and republished might not be suitable because each republish triggers a precomputation. We recommend acceleration for workbooks that are published for consumption.
- If a workbook uses multiple extracts, then their refresh triggers precomputation of the data. Thus, frequent extract refreshes for enabled workbooks could cause a spike in backgrounder job load, especially given that, by design, View Acceleration jobs are run after the successful extract refresh.
- The precomputed data for workbooks is stored as materialized views in Hyper.