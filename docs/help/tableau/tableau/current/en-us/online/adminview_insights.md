---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a08df629917dc6e3491e99405b72f6226ab3044117b0ecb5be331897944e1883
title: Use Admin Insights to Create Custom Views
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/adminview_insights.md
canonical_url: https://help.tableau.com/current/online/en-us/adminview_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a403904f8751b2f038f4d9105e6d51a4c161dd22a4d468ae74532fd1b1a0698
description: Use Admin Insights curated data sources and workbook to build custom views about your Tableau Cloud site.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Use Admin Insights to Create Custom Views

You can get more visibility into your Tableau Cloud deployment by using Admin Insights.

Admin Insights is a Tableau Cloud-only project that is pre-populated with carefully curated data sources and a pre-built workbook of your site's data. Using the resources available to you through the Admin Insights project, you can create custom views to help answer a range of common questions you might have about your site.

For example:

- What's my Tableau Cloud adoption rate in my organization?
- What are common trends around the site's deployment?
- What content is popular?
- What are my users doing?
- How should licenses be allocated?

## Connect to Admin Insights data

If you're a site admin or someone who has been granted access to the Admin Insights project, you can access the Admin Insights data sources directly from Tableau Cloud using Web Authoring or through Tableau Desktop.

**From Tableau Cloud**

1. Sign in to Tableau Cloud and navigate to the Admin Insights project.
2. Select Create > Workbook and select one of the data sources to get started.

**From Tableau Desktop**

1. Open Tableau Desktop, under Connect, select Tableau Server.
    
    **Note:** If you're not already signed in to Tableau Cloud, in the Tableau Server Sign In dialog, click the Tableau Cloud hyperlink. Enter your Tableau Cloud credentials and then click Sign In.
2. In the search box, type the name of the data source you're looking for.
3. Select a data source and click Connect to get started with your analysis.

## Start creating custom views

As you think about how you want to approach the analysis of your site and user metrics, consider some of the following questions that organizations commonly ask:

- What are the most popular views or data sources?
- Who are the most active users (i.e., who are the power users)?
- What are the most common tasks performed on the site?
- How many licenses are being used?
- Who hasn't signed in to the site in more than 90 days?

### Explore the pre-built workbook

To help you answer the previous questions (and more), go to the pre-built workbook, Admin Insights Starter, to see what kind of insights it can offer. The workbook serves as a template for creating more detailed dashboards and workbooks that address unique questions related to your site or organization.

Starting in October 2024, localized versions of the Admin Insights Starter workbook are available as accelerators on [Tableau Exchange](https://exchange.tableau.com/search?q=admin+insights+starter).

![A dashboard with data about users, login activity, traffic, and adoption of admin templates.](/tableau/current/en-us/online/en-us/Img/insights_workbook.png)

**Focus:** Site activity  
**Data source:** TS Users

Use this dashboard to explore high-level site activity by user role.

This dashboard shows you some of the ways you can analyze your site's log and activity metrics. Admin Insights captures up to 90 days of data by default and up to 365 days with an [Advanced Management](https://help.tableau.com/current/online/en-us/itm_intro.htm) license. The "Last Publish" and "Last Access" dates can go back to the date the site was created, except for these fields:

- last\_datasource\_access\_date
- last\_datasource\_publish\_date
- last\_view\_access\_date
- last\_workbook\_publish\_date
- web\_authoring\_last\_access\_date

**Do more with this dashboard:**

- Change the "Inactivity threshold" (yellow by default) using the parameter control in the upper-right corner.
- Create URL actions that can email users based on their activity type. For example, email users when they haven't signed in to the site, accessed content, or published content in the last 90 days.
- Create additional views for this dashboard that compares the last 90 days (default) of activity (sign in, access, or publish) to the last 30 days, 60 days, and all days.

**Focus:** Group membership and licensing  
**Data source:** Groups, TS Events, TS Users

The dashboard shows you the count of groups and grouped users on the site. Use the filters or click a row or mark in the Group Breakdown worksheet to select a group. After a single group is selected, you can view membership and license details.

The dashboard shows you the following types of information:

- Group membership: How many groups and grouped users are on the site
- License consumption: The percentage of groups using licenses on sign-in
- Site roles and license type: Which users are members of the group and what site role are they assigned

**Do more with this dashboard:** Select a user from the membership worksheet to email all group members.

**Focus:** Sign-in activity  
**Connects to:** TS Events (primary), TS Users (secondary)

Use this dashboard to explore trends in sign-in activity.

Using the "Select Events or Distinct Actors" selector on the left, you can see your site's weekly, daily, and hourly sign-in-related activity. Because there are two data sources behind this dashboard, you can see sign-ins by all users, not just users with recent sign-in activity.

**Do more with this dashboard:** Duplicate the dashboard and keep only the "Login user breakdown." Then change the filter on the "Last Login Date" to null to see a list of users who have never signed in to the site. You can also email them depending on what kind of action you want users to take.

**Focus:** Content access and usage  
**Connects to:** TS Events

The information in the dashboards show you the following types of information:

- View access activity: When a view has been accessed and by whom.
- Data source access activity: When 1) a published data source has been connected to through Web Authoring or Tableau Desktop or 2) a user has viewed or published a workbook that uses the published data source.
- Workbook publish activity: When a workbook has been published and by whom.
- Data source publish activity: When a published data source has been published and by whom.

**Do more with this dashboard:** Using the "Project Name" selector in the upper-right corner, select a project on your site to filter on. This filter affects all sheets in the Admin Insights Starter.

**Focus:** Content usage and disk space  
**Connects to:** Site Content, TS Events

The dashboard shows you the following types of information:

- Disk space usage by activity: Amount of space used by stale content and content considered active - content accessed in the time frame below the stale threshold.
- Space used by item: Amount of space used by content on the site. The x-axis shows the number of days since the content was last viewed, while the y-axis shows the size.
- Space used by stale and unused content: Total amount of space used by stale and unused content. You can use this information to determine which content is the most stale or takes the most space.

**Do more with this dashboard:**

- Use the Inactivity Threshold to determine how long content can go unused before it's deemed stale. Changing this value filters content items that don't meet the threshold.
- Use the Project Name selector to filter content by project. This filter affects all sheets in the Admin Insights Starter.
- To maintain a clean site, remove content that is no longer in use. If you're unsure, select an item to email the content owner before deleting it.

**Focus:** Content ownership and disk space  
**Connects to:** Site Content, TS Events

The dashboard shows you the following types of information:

- Site capacity: Amount of space used in relation to the total site capacity.
- Space usage by project: Amount of space used by top-level projects. Selecting a project filters the other worksheets to show content items, size, and ownership details.
- Space usage by item: Amount of space used by content items, such as workbooks, data sources, flows, and virtual connections.
- Space usage by user: Check how much space content owners are using and identify if any groups or users are exceeding their allotted space.

**Do more with this dashboard:** 

- Use the Project Name selector to filter content by project. This filter affects all sheets in the Admin Insights Starter.
- Select an item or user to send an email and clarify how the content is used.

**Focus:** Dashboard performance  
**Connects to:** Viz Load Times

The dashboard shows you the following types of information:

- Success metrics: See the average dashboard load time, total number of requests, and total number of content owners.
- Performance ratings: Users can set performance thresholds to see what percentage of dashboards fall into each rating. By using performance ratings, you can quickly identify content that needs improvement.
- Number of requests: Users can filter by the number of requests to see the most popular content. Understanding how often content is viewed can help prioritize performance fixes.
- Content list: See the count and average load time for projects, workbooks, and views. Users can filter columns by item name or the entire dashboard by workbook owner.

**Do more with this dashboard:** 

- Use performance ratings to understand the overall health of dashboards. To see the most problematic dashboards, select the lower percentage within each performance rating to filter content.
- Identify performance issues and trends over time. To collaborate with content owners on performance problems, hover over or select the marks in the Views column to see their username.

### Explore the data sources

You can connect to Admin Insights data sources from Tableau Cloud and Tableau Desktop. Connecting to the data sources directly allows you to explore the data and build dashboards or workbooks specific to your organization. For more information about how to connect, see [Connect to Admin Insights data](#connect) in this topic.

The following table provides an overview of each data source.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"> <col></colgroup><tbody><tr><th>Data source</th><th>Description</th></tr><tr><td><a href="https://help.tableau.com/current/online/en-us/adminview_insights_events.htm">TS Events</a></td><td>TS Events functions as a primary audit data source. It contains data about the various events happening on your site, including sign-in, publishing, and accessing views.</td></tr><tr><td><a href="https://help.tableau.com/current/online/en-us/adminview_insights_users.htm">TS Users</a></td><td>TS Users contains data about your users, such as remaining licenses, site roles, and workbooks owned by a user. It also includes product activation and usage data for <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Prep, web authoring, and site role-specific capabilities.</td></tr><tr><td><a href="https://help.tableau.com/current/online/en-us/adminview_insights_groups.htm">Groups</a></td><td>The Groups data source identifies the group membership of users on the site.</td></tr><tr><td><a href="https://help.tableau.com/current/online/en-us/adminview_insights_site_content.htm">Site Content</a></td><td>The Site Content data source provides essential governance information about the assets on your site, such as projects, workbooks, flows, and views. It also includes Tableau Pulse information.</td></tr><tr><td><a href="https://help.tableau.com/current/online/en-us/adminview_insights_viz_load_times.htm">Viz Load Times</a></td><td>Viz Load Times contains the load time information for views on your site, helping content authors understand the user experience when loading views.</td></tr><tr><td><a href="https://help.tableau.com/current/online/en-us/adminview_insights_job_performance.htm">Job Performance</a></td><td>Job Performance contains events and runtime information for background jobs on the site, such as extract refreshes and flow runs. It also includes Tableau Bridge refresh data, such as the Bridge client name, pooling data, and refresh started and completed times.</td></tr><tr><td><a href="https://help.tableau.com/current/online/en-us/adminview_insights_permissions.htm">Permissions</a></td><td>Permissions contains the effective permissions for all users and content on the site. Site administrators can use the data source to identify gaps in permissions security and ensure that only the appropriate users can access content items.</td></tr><tr><td><a href="https://help.tableau.com/current/online/en-us/adminview_insights_subscriptions.htm">Subscriptions</a></td><td>The Subscriptions data source provides details about subscriptions on the site, including the name of the creator and recipient, content item, job status, and schedules. It also includes Tableau Pulse information.</td></tr><tr><td><a href="https://help.tableau.com/current/online/en-us/adminview_insights_tokens.htm">Tokens</a></td><td>Tokens contains information about active, unexpired user tokens on the site, including personal access tokens (PATs), refresh tokens, and OAuth tokens. Site administrators can monitor token usage and expiration through the data source, rotating essential tokens as needed.</td></tr></tbody></table>

## Other articles in this section