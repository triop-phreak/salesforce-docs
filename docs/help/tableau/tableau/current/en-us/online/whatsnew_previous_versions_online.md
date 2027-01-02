---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 667282e7dfcc7947f8e1ecf33b9307009837d7085cd6fe457c04c8166a160104
title: Features Introduced in Previous Versions of Tableau Cloud
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/whatsnew_previous_versions_online.md
canonical_url: https://help.tableau.com/current/online/en-us/whatsnew_previous_versions_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 546030574439919c76c1c319c03387653e1a82df4e110a848d1e899667a56dfe
description: Browse features introduced in previous versions of Tableau Cloud.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Features Introduced in Previous Versions of Tableau Cloud

> [!TIP]
> 
> To see the latest Tableau Cloud additions since June 2022, use the Tableau Release Navigator in [Tableau Cloud Release Notes](https://help.tableau.com/current/online/en-us/whatsnew_online.htm).

Browse summaries of features for previously released versions.

[All Tableau Cloud Release Notes](https://www.tableau.com/support/releases/online "All Tableau Cloud Release Notes") | [All Known Issues](https://issues.salesforce.com/ "All Known Issues")

## Added in previous versions

Added in June 2022

### Provision users and groups with Azure Active Directory

Site administrators can now automate user management, provision groups, and assign Tableau Cloud site roles through Azure Active Directory. For more information, see [Configure SCIM with Microsoft Entra ID](https://help.tableau.com/current/online/en-us/scim_config_azure_ad.htm).

### Authorize access to Tableau REST API using Tableau connected apps

Using connected apps, you can programmatically authorize access to the REST API on users’ behalf using JSON web tokens (JWTs).

For more information, see [Access Scopes for Connected Apps](https://help.tableau.com/current/online/en-us/connected_apps_scopes.htm).

### Enable Explain Data by default per site

Site admins can enable Explain Data by default using site settings and the Explain Data permission. Authors no longer need to set the workbook option Allow Explain Data to be used in this workbook when viewed online in the Explain Data Settings dialog box (the workbook setting has been removed). Access to Explain Data in viewing mode is based on site setting, site role, and the Explain Data permission.

For more information, see [Control Access to Explain Data](https://help.tableau.com/current/online/en-us/explain_data_control_access.htm).

### Adjust the comparison and date range for metrics

You can now edit a metric's configuration to change the comparison, date range, and status indicator. Previously, you could only configure these options when you created a metric. For more information, see [Edit a metric's configuration](https://help.tableau.com/current/online/en-us/metrics_create.htm#config).

### Add a Tableau Data Story to your dashboard

You can now create a Data Story in Tableau Cloud and in English only. Data Stories automatically generates narrative insights within your dashboard, saving time and surfacing relevant insights. As you interact with your dashboard, the stories written by Data Stories adjust allowing you to dive deeper into data and identify key insights faster. For more information, see [Create a Tableau Data Story (English Only)](https://help.tableau.com/current/online/en-us/data_stories.htm).

### Edit published data sources

As of June, you can now edit more types of connections, including Amazon Athena, OData, Databricks, and SharePoint lists. For more information, see [Edit a Published Data Source](https://help.tableau.com/current/online/en-us/edit_datasources.htm).

### Suspend accelerated views automatically

You can now automatically suspend acceleration for views that are consuming unnecessary resources. Set a threshold for the number of times an acceleration task can fail per day, week, or month before the acceleration is automatically suspended. For more information, see [View Acceleration](https://help.tableau.com/current/server/en-us/data_acceleration.htm).

### Understand the ICU 68.2 upgrade

For improved security and better language support, we're upgrading to the current International Components for Unicode (ICU) library, 68.2. This update resolves issues with ordering and better handles new Unicode characters. This update can impact dashboard sorting, filtering, and calculations. If you use string comparisons in calculated fields, confirm that your calculations are still working as expected. For more information, see [String Functions](https://help.tableau.com/current/pro/desktop/en-us/functions_functions_string.htm).

### Tableau Catalog - part of Data Management

**Ask Data Lenses appear in lineage** - The lineage pane now contains lens information. For more information, see [Use Lineage for Impact Analysis](https://help.tableau.com/current/online/en-us/dm_lineage.htm).

### Virtual connections - part of Data Management

**Virtual connections support revision history** - Revision history lets you view the changes to the connection, delete a revision, or restore the connection to a previous version.

**Enhanced filter features for data policy testing** - In the virtual connection editor, when you preview the data with your data policy applied, you can now see the values that are allowed by the policy and the values that are filtered out.

### Tableau Bridge support for OAuth

Tableau Bridge now supports OAuth as an authentication method for connections to: Snowflake, Google BigQuery, Google Drive, Salesforce, and OneDrive. Using OAuth provides better security than basic username and password authentication and is easier to manage. For more information, see [Publish OAuth enabled private cloud-based data sources](https://help.tableau.com/current/online/en-us/to_bridge_vpc.htm#oauth_bridge).

Added in May 2022

### Admin Insights Job Performance data source

Get more visibility into your site with Admin Insights. You can now connect to the Job Performance data source to see events and runtime information for background jobs on the site. Jobs include extracts refreshes, Bridge refreshes, and flow runs. For more information, see [Use Admin Insights to Create Custom Views](https://help.tableau.com/current/online/en-us/adminview_insights.htm).

Added in March 2022

### IPv4 address support for Bridge pools

When mapping domains to Bridge pools, site admins can specify IPv4 addresses in the Private Network allowlist to refresh data sources and virtual connections that use IPv4 addresses in their connections. For more information, see [Configure Pools](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm#ip).

### Accelerate load time for your view

Workbook owners, site administrators, and server administrators can now accelerate load time for their views. View Acceleration precomputes long-running queries, so accelerated workbooks load faster. For more information, see [View Acceleration](https://help.tableau.com/current/server/en-us/data_acceleration.htm).

![View Acceleration window](/tableau/current/en-us/online/en-us/Img/view_acceleration.png)

### Customize the View Data window

In a worksheet, you can customize the tabular display of your data in the View Data window. Remove columns from the default view, change the column order, sort columns, or add columns to provide deeper context. You can then download the customized view of the underlying data as a CSV file to share with your team.

**Note**: When you customize the View Data window, the changes remain only while the View Data window is open.

The new View Data window and customization options are available in Tableau Cloud, Tableau Server, and Tableau Desktop. For more information, see [View Underlying Data](https://help.tableau.com/current/pro/desktop/en-us/inspectdata_viewdata.htm).

The View Data window and its options are accessible for keyboard navigation and screen readers in Tableau Cloud, Tableau Server, and Tableau Desktop. For more information, see [View Data Window](https://help.tableau.com/current/pro/desktop/en-us/access_keyboard_navigation.htm#view-data-window) in "Keyboard Accessibility for Tableau".

### Open the Sheet Description for a workbook on the web

Sheet Description is now available in Tableau Cloud and Tableau Server. While editing a workbook on the web, in the Worksheet menu, select Sheet Description. Field descriptions are also available on the web. For more information, see [Get Details About Fields and Sheets in a Workbook](https://help.tableau.com/current/pro/desktop/en-us/inspectdata_describe.htm).

### Change to Search behavior in Tableau

Beginning with the 2022 Spring release, the Search functionality on the Search Results page in Tableau has changed. Prior to this release, content was indexed to allow “partial token matching.” This meant that you could search for a partial string. For example, if you searched for “super” the results could include content that contained the word “Superstore” in the title, description or columns, even if the word “super” was not present by itself.

As of Spring 2022, indexing is done in a new way that supports both “full token matching” and “fuzzy token matching.” This means that the results you see will be based on complete strings, and will not do partial matches. Fuzzy matching provides partial matching on complete strings. To find "Superstore", you need to search for “superstore” or some variation of that entire string, for example “supertor”, “sperstore”, or “superstores”. Searching on just “super” will not return that match. The goal and benefit of this approach is to reduce noise, limiting the results to content that more closely matches your search string.

Recommendations for taking advantage of this change:

- Use complete words in your query
- Search for words that are present in the title or description of the content

#### Quick Search

The behavior of Quick Search has not changed, so partial token matching is still supported, but this means that the results in Quick Search will likely not be the same as the results in the Search Results page.

### Tableau Catalog - part of Data Management

**Certifications and data quality warnings for virtual connections** - You can now certify and set data quality warnings on virtual connections.

**Virtual connections appear in lineage** - The lineage pane now contains both virtual connection and virtual connection table information. For more information, see [Use Lineage for Impact Analysis](https://help.tableau.com/current/online/en-us/dm_lineage.htm).

#### Developer Resources

**Virtual connections in the Metadata API** - Virtual connections and virtual connection tables are now addressable using the Metadata API, and can appear in output when using it. For more information, see [Understand the Metadata Model](https://help.tableau.com/current/api/metadata_api/en-us/docs/meta_api_model.html) in the Tableau Metadata API Reference.

### Virtual connections - part of Data Management

**Salesforce connector supports virtual connections** - You can connect Tableau to your Salesforce data and create virtual connections and data policies that implement row-level security. See [About Virtual Connections and Data Policies](https://help.tableau.com/current/online/en-us/dm_vconn_overview.htm) for details about virtual connections.

**Virtual connections added to space usage view** - Virtual connections are added as an Object Type in the Stats for Space Usage view so administrators can see how much disk space virtual connections use.

Added in January 2022

### Set up OAuth for Salesforce CDP

As a Tableau Cloud site admin, you can set up OAuth for Salesforce CDP. For more information, see [Connect Tableau Cloud Web Authoring to Salesforce Data Cloud](https://help.tableau.com/current/online/en-us/config_oauth_sfdc_cdp_online.htm).

### Update Admin Insights data sources

As a Tableau Cloud site admin, you can now specify how often Admin Insights data sources are updated on your site. For more information, see [Manage Admin Insights](https://help.tableau.com/current/online/en-us/adminview_insights_manage.htm).

### Tableau Cloud sign-in updates

For users added to multiple Tableau Cloud sites, the sign-in process will now prompt users to enter the site URI of the site they are attempting to access. For more information, see [Sign In to Tableau Cloud](https://help.tableau.com/current/online/en-us/to_signin.htm).

### Get view load times with Admin Insights

Get more visibility into your Tableau Cloud site with a new Admin Insights data source. You can now connect to Viz Load Times to see load time information for views published on your site. For more information, see [Use Admin Insights to Create Custom Views](https://help.tableau.com/current/online/en-us/adminview_insights.htm).

Added in December 2021

### Reset MFA verification methods

Site admins can now reset MFA for users who lose all their usual MFA verification methods and are locked out of the site. For more information, see [Multi-Factor Authentication and Tableau Cloud](https://help.tableau.com/current/online/en-us/to_security_mfa.htm#mfa_locked_out).

### Support for IdP-initiated SLO

In addition to supporting service provider (SP)-initiated single log out (SLO), Tableau Cloud supports identity provider (IdP)-initiated SLO. For more information about SAML configuration and requirements, see [SAML Requirements for Tableau Cloud](https://help.tableau.com/current/online/en-us/saml_online_requ.htm).

### Use Tableau connected apps to enable SSO for embedded content

In early January 2022, as a site admin, you can use Tableau connected apps to create and manage explicit trust relationships between your Tableau Cloud site and custom applications where Tableau content is embedded. With connected apps, you can restrict which content can be embedded and where the content can be embedded, and provide users the ability to access embedded content using single sign on (SSO) without having to integrate with an identity provider (IdP). For more information, see [Use Tableau Connected Apps for Application Integration](https://help.tableau.com/current/online/en-us/connected_apps.htm).

### Keep more data fresh across multiple private networks

Site admins can now configure multiple Bridge pools to load balance data freshness tasks. Pools can be mapped to domains, giving you the ability to dedicate pools to keeping specific data fresh and maintain security by restricting access to protected domains in your private network. For more information, see [Configure Pools](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm).

### Schedule and manage refreshes for file-based data sources directly in Tableau Cloud

Beginning with Bridge version 2021.4.3, refreshes for file-based data sources using Bridge will be integrated with Online schedules. Publishers can schedule and manage refresh schedules for file-based data sources directly from Tableau Cloud. For more information, see [Set Up a Private Network Refresh Schedule](https://help.tableau.com/current/online/en-us/to_sync_schedule.htm).

**Note:** Your site admin must have at least one Bridge 2021.4.3 client in a pool mapped to the domain where your file-based data sources are located.

### Data freshness support for virtual connections

Keep new virtual connections that connect to private network data fresh using Bridge. Data Management must be enabled for your site to create and use virtual connections. For more information about virtual connections, see [About Virtual Connections and Data Policies](https://help.tableau.com/current/online/en-us/dm_vconn_overview.htm).

### Edit published data sources

In Tableau Cloud, you can now edit published data sources. Previously, only data sources embedded in workbooks could be edited.

Whether you’re creating a new published data source or editing an existing published data source, you can create joins and edit the schema from the Data Source page. Then use the Scratchpad to test your changes, create folders, organize hierarchies, and rename fields and aliases before publishing your data source—all without ever leaving Tableau. For more information, see [Edit a Published Data Source](https://help.tableau.com/current/online/en-us/edit_datasources.htm).

![Edit Data Source button](/tableau/current/en-us/online/en-us/Img/edit_published_data_source.png)

### Copy and paste dashboard objects

You can now copy and paste objects either within the current dashboard, or from dashboards in other sheets and files. Note that you can't, however, copy sheets in a dashboard, items that rely on a specific sheet (such as filters), or objects on a device layout. For the complete list of unsupported items and detailed instructions, see [Copy objects](https://help.tableau.com/current/pro/desktop/en-us/dashboards_create.htm#Copy).

![Dashboard object context menu expanded with the Copy Dashboard Item option selected.](/tableau/current/en-us/online/en-us/Img/dashboard_copy_object.png)

### Replay animations in dashboards, stories, and worksheets

You can now replay animations in dashboards, stories, and worksheets wherever you use Tableau. Click the Replay button to rewind and replay the most recent animation. You can also choose the speed at which you want to replay the animation: actual speed, 2x speed, or 1/2 speed. Animations help you see how your data is changing in context, so you can make better conclusions about your data. For more information, see [Format Animations](https://help.tableau.com/current/online/en-us/formatting_animations.htm).

![Animation of clicking Replay button and changing Replay speed](/tableau/current/en-us/online/en-us/Img/replay_animations.gif)

### Share Ask Data vizzes with Slack

If your Tableau administrator has configured Slack integration, you can quickly share Ask Data vizzes with anyone who has access to a lens. In the upper right corner of the browser, click the Share icon, then enter specific user names in the text box.

![Share icon](/tableau/current/en-us/online/en-us/Img/ask_data_link.png)

For more information, see [Share Ask Data vizzes via email, Slack, or a link](https://help.tableau.com/current/online/en-us/ask_data.htm#Share).

### Use terms previously reserved for analytical functions in Ask Data

Previously, analytical terms found in data source field names and values were ignored by Ask Data. But now it treats terms like "average," "group," "filter," "limit," "sort," and "date" just like any other form of data, letting you analyze data sources without needing to revise their contents.

### Query fields with table calculations in Ask Data

Ask Data now lets you query fields with table calculations. Be aware that you cannot include filters, limits, or "year over year difference" comparisons in your query expressions for these calculations.

### Add Ask Data lenses to Favorites

You can now add Ask Data lenses to your Favorites list for a site, helping you easily return to them.

### Provide feedback to Ask Data lens authors

If you have questions about the structure of a lens or how best to use it with Ask Data, you can send feedback directly to the author.

To the left of the query box for Ask Data, click the "i" icon.

![Hovered over information icon showing the Ask Data tips tooltip.](/tableau/current/en-us/online/en-us/Img/ask_data_tips_button.png)

Then, at the bottom of the tips dialog, click Contact the Lens Author.

This option is enabled by default, but lens authors can hide it by following the steps in [Let users email you questions about a lens](https://help.tableau.com/current/online/en-us/ask_data_lenses.htm#Let).

### Rename fields and tables when authoring Ask Data lenses

If field and table names in a data source don't reflect terms your users would recognize, lens authors can now rename these items for each lens.

At left, hover over individual tables or fields, and click the pencil icon:

![A list of fields with the edit icon next to one value.](/tableau/current/en-us/online/en-us/Img/ask_data_synonyms.png)

Then provide a more representative name by clicking the pencil icon to the right.

![Field details with an edit icon.](/tableau/current/en-us/online/en-us/Img/ask_data_rename.png)

For more information, see [Create or configure a lens page on your Tableau site](https://help.tableau.com/current/online/en-us/ask_data_lenses.htm#Create).

### Embed metrics into webpages

Include metrics on the webpages and apps where they are relevant by embedding them. To embed a metric, copy the embed code provided on your Tableau site or write your own embed code. An embedded metric follows the same sign in and permission restrictions as the site the metric is embedded from on Tableau Cloud or Tableau Server, so your metric's data is secure. For more information, see [Embed Metrics into Webpages](https://help.tableau.com/current/pro/desktop/en-us/embed_metrics.htm).

### Configure new comparisons and statuses for metrics

When you create a metric, you can now adjust the date range, configure the historical comparison, and set status indicators. The comparison and status you set are displayed on the metric card, giving users an easy to understand indicator of how the metric is performing compared to a prior point in time or a specific value you’ve defined. For more information see, [Create and Troubleshoot Metrics (Retired)](https://help.tableau.com/current/online/en-us/metrics_create.htm).

![Grid of profit metrics with good and bad statuses](/tableau/current/en-us/online/en-us/Img/metrics_grid.png)

### Salesforce Admin Insights and Nonprofit Cloud

After connecting to Salesforce, you can now publish additional workbooks and data sources for Salesforce Admin Insights and Nonprofit Cloud. The content is customized for your organization and allows you to explore your Salesforce data in Tableau Cloud. For more information, see [Create Workbooks with Salesforce Data](https://help.tableau.com/current/online/en-us/to_connect_salesforce.htm).

### Data Management

### Virtual connections and data policies - part of Data Management

Virtual connections and data policies are included in the separately licensed Data Management capabilities for Tableau Cloud. These new data management features enable you to provide a single, centralized connection to a database for your users, as well as define row-level security on the tables in the connection using a data policy. For more information, see [About Virtual Connections and Data Policies](https://help.tableau.com/current/online/en-us/dm_vconn_overview.htm).

#### With virtual connections you get Quick Help

As you create and test your new virtual connection, help is just a click away. Delivered in the product, Quick Help shows relevant just-in-time help content based on where you are or what you're doing in the virtual connection editor. Simply click the ? icon on the top right of your screen to open the movable help window.

![Quick help pane appears in the product](/tableau/current/en-us/online/en-us/Img/dm_vconn_quick_help.png)

### Tableau Catalog - part of Data Management

**Custom SQL information on content lineage pages** - Catalog lineage pages show information that helps users understand more about custom SQL in their content.

- A banner on lineage pages identifies content that uses custom SQL.
- You can review the custom SQL query.
- A warning is shown for custom SQL queries that could result in incomplete lineage.

For more information, see [Supported lineage](https://help.tableau.com/current/pro/desktop/en-us/customsql.htm#supported-lineage) in the Tableau Desktop and Web Authoring Help.

**Tableau Catalog supports the T-SQL dialect in custom SQL queries** - Support for the T-SQL dialect means Tableau Catalog can provide more complete lineage when custom SQL is used. For more information, see [Supported queries](https://help.tableau.com/current/pro/desktop/en-us/customsql.htm#supported-queries) in the Tableau Desktop and Web Authoring Help.

**Data quality warnings links in email automatically open the Data Details pane** - When you click a data quality warning in a subscription email, the view opens with the Data Details pane shown. Also, a new embed parameter, showDataDetails, is available to open the view with the Data Details pane shown. For more information, see [Parameters for Embed Code](https://help.tableau.com/current/pro/desktop/en-us/embed_list.htm) in the Tableau Desktop and Web Authoring Help.

**Inherited descriptions appear in the fields list on lineage pages** - When a description for a field exists upstream from the field, it now appears in the fields list on lineage pages with information about where the description is inherited from. For more information, see [How field descriptions are inherited](https://help.tableau.com/current/pro/desktop/en-us/qs_content_page.htm#how-field-descriptions-are-inherited-if-tableau-catalog-is-enabled) in the Tableau Desktop and Web Authoring Help.

**Easily create Prep flows based on external assets** - Now you can use databases and tables as starting points for new flows in Prep web authoring. For more information, see [Start a new flow](https://help.tableau.com/current/prep/en-us/prep_startflow.htm#start-a-new-flow) in the Tableau Prep Help.

Added in September 2021

### Share, collaborate, and keep up with your data in Slack

You can now see Tableau notifications in Slack with the Tableau for Slack app, which lets Tableau Cloud site administrators connect with a Slack workspace. Once connected, licensed Tableau users can receive notifications in Slack when they’re mentioned in a comment, when teammates share content with them, or when data meets a specified threshold in a data-driven alert. For more information, see [Integrate Tableau with a Slack Workspace](https://help.tableau.com/current/online/en-us/slack_admin.htm).

### Save workbooks in Personal Space

Creators and Explorers can now edit and save content to Personal Space, a private location for each web author on a Tableau site. Content saved to Personal Space is private to the user and controlled by added resource governance. In Settings, you can enable Personal Space and set user storage limits. Administrators can continue to access and manage all content, including Personal Space content. For more information, see [Create and Edit Private Content in Personal Space](https://help.tableau.com/current/online/en-us/personal_space.htm).

### Set your workbook data freshness policy

Strike a balance between performance and data freshness by using workbook data freshness policies. While cached data is great for the performance of live-connection workbooks, seeing stale cached data in a viz can cause confusion and frustration for workbook users. Now with data freshness policies, workbook owners or administrators can choose granular data freshness policies, so the freshest data appears when your business needs it.

From the Workbook Details dialog in Tableau Cloud or Tableau Server, choose **Edit Data Freshness Policy**. Then, choose one of the following:

- **Site default** (12 hours in Tableau Cloud)
- **Always live** (Tableau will always get the latest data.)
- **Ensure data is fresh every**...then, set your interval, such as every 12 hours.
- **Ensure data is fresh at**...then set your days and times, such as Monday, Wednesday, and Friday. at 09:00 AM Pacific time.

Data freshness policies allow you to optimize workbook performance on a schedule that meets the needs of your business. For more information, see [Set a Data Freshness Policy for Query Caches](https://help.tableau.com/current/online/en-us/data_freshness_policy.htm).

![Animation of editing a data freshness policy](/tableau/current/en-us/online/en-us/Img/data_freshness.gif)

### Rename published data sources

In Tableau Cloud and Tableau Server, you can now rename a published data source for which you have **Save** permissions. To rename a published data source, click the **More actions** menu, and choose **Rename**—just like renaming workbooks. You can also rename a published data source using the [Update Data Source REST API](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source). When a published data source is renamed, all workbooks that use that data source will use the new name after the next data source refresh is complete. For more information, see [Best Practices for Published Data Sources](https://help.tableau.com/current/pro/desktop/en-us/publish_datasources_about.htm).

### Use axes animations to see and understand changes in scale

Axes animations are now available in Tableau Desktop, Tableau Cloud, and Tableau Server. For example, when you filter your viz to include a new data group, you’ll see that the scale of the axis changes because a new value was added. Axes animations allow you to see changes of scale in context so you can make better conclusions about your data. For more information, see [Format Animations](https://help.tableau.com/current/pro/desktop/en-us/formatting_animations.htm).

![Animation of axes changing when categories are filtered](/tableau/current/en-us/online/en-us/Img/axes_animations.gif)

### Use advanced filtering

From wherever you use Tableau, you can now use advanced filtering that was previously available only in Tableau Desktop. Use Wildcard filtering to filter for strings that match your filter criteria. Or, author Formulas that work with Conditions or Top N filters. For more information, see [Filter categorical data (dimensions)](https://help.tableau.com/current/pro/desktop/en-us/filtering.htm#filter-categorical-data-dimensions).

### Set new permission capability for metrics

The Create/Refresh Metrics permission capability has been added for workbooks. For more information, see [Permission Capabilities and Templates](https://help.tableau.com/current/online/en-us/permissions_capabilities.htm) in the Permissions topic.

Prior to 2021.3, the Create/Refresh Metrics capability was controlled by the Download Full Data capability. On workbooks created prior to 2021.3, users who had the Download Full Data capability will have the Create/Refresh Metrics capability.

This new capability provides finer-grained control over your data, allowing you to grant users the ability to create metrics while denying the ability to view or download the full data for the view.

### Control access to Explain Data with new site setting and Run Explain Data permission capability

Tableau administrators can now control the availability of Explain Data in site settings. Prior to 2021.3, the ability to enable or disable Explain Data was controlled at the server level only using the tsm configuration set option ExplainDataEnabled.

Authors can now control the availability of Explain Data at the workbook level using the Run Explain Data permission capability. For more information, see [Explain Data](https://help.tableau.com/current/online/en-us/permissions.htm#explain-data) in the Permissions topic.

**Note**: To make Explain Data available in viewing mode, a workbook author must also select the option **Allow Explain Data to be used in this workbook when viewed online** in the Explain Data Settings dialog box. For more information, see [Control Access to Explain Data](https://help.tableau.com/current/online/en-us/explain_data_control_access.htm).

### Limit the number of tags per item

A new setting allows you to limit the number of tags that users can add to Tableau content, such as workbooks and metrics, and external assets, such as databases and tables. This setting ensures that tags don’t pose resource consumption problems. When you lower the tag limit, it prevents new tags from being added above the limit, but it doesn’t remove existing tags on items in excess of the limit. For more information, see [Site Settings Reference](https://help.tableau.com/current/online/en-us/sites_add.htm).

### Ensure JDBC or ODBC connection customizations are used by Bridge

If a [Tableau Datasource Customization (TDC) file](https://help.tableau.com/current/pro/desktop/en-us/connect_customize.htm) is used to customize your generic JDBC or ODBC connections, you can use the steps described in [Use .tdc files for generic JDBC or ODBC connections](https://help.tableau.com/current/online/en-us/to_sync_client_settings.htm#tdc) to ensure those customizations are used by Bridge as well.

### Monitor Bridge refreshes using JSON logs

Create data sources and views to monitor refresh jobs by connecting to a Bridge client’s JSON log files. For more information, see [Configure Pools](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm#json).

### Provide feedback to Ask Data lens authors

If you have questions about the structure of a lens or how best to use it with Ask Data, you can send feedback directly to the author.

1\. To the left of the query box for Ask Data, click the "i" icon.

![Hovered over information icon showing the Ask Data tips tooltip.](/tableau/current/en-us/online/en-us/Img/ask_data_tips_button.png)

3\. At the bottom of the tips dialog, click Contact the Lens Author.

This option is enabled by default, but lens authors can hide it by following the steps in [Let users email you questions about a lens](https://help.tableau.com/current/online/en-us/ask_data_lenses.htm#Let).  

### Use terms previously reserved for analytical functions in Ask Data

Previously, analytical terms found in data source field names and values were ignored by Ask Data. But now it treats terms like "average," "group," "filter," "limit," "sort," and "date" just like any other form of data, letting you analyze data sources without needing to revise their contents.

### Access table calculations in Ask Data

If a published data source contains calculated fields with table calculations that aggregate or sort, Ask Data now indexes and analyzes those just like other fields. (Table calculations that filter or limit data are not supported.)

### Use longer field values in Ask Data

Ask Data now indexes field values with lengths of up to 200,000 characters, far above the previous limit of 10,000.

### Set up custom OAuth for Dremio

Beginning with version 2021.3, you can set up custom OAuth for Dremio. For more information, see [OAuth Connections](https://help.tableau.com/current/online/en-us/protected_auth.htm#custom).

### Data Management

#### Tableau Catalog - part of Data Management

**Inherited descriptions appear in web authoring** - When a description for a field exists upstream from the field, it now appears in web authoring with information about where the description is inherited from. For more information, see [Describe fields in a published data source](https://help.tableau.com/current/pro/desktop/en-us/qs_content_page.htm) in the Tableau Desktop and Web Authoring Help.

**Assets in personal spaces are indexed** - Tableau Catalog indexes assets in personal spaces, but users who browse through the lineage tool see **Permissions required** instead of information about workbooks in personal spaces.

**Data quality warnings appear in subscription emails** - Subscription emails can include data quality warnings for workbooks or views if their upstream assets have warnings. For more information, see [Data quality warnings in subscriptions](https://help.tableau.com/current/online/en-us/dm_dqw.htm#subscriptions).

Added in August 2021

### See color-coded data types and simplified phrasing for limiting and sorting in Ask Data

As you create queries in Ask Data, you'll see helpful color-coded icons that identify data types such as numbers, text strings, tables, and so on. Phrasing for limiting filters and sorting has been simplified too, making Ask Data's interpretations of your queries more clear.

![Ask Data UI showing modular phrasing with field names. ](/tableau/current/en-us/online/en-us/Img/ask_data_simple_phrasing.png)

### Identify elements used in interpretations for Ask Data

Ask Data has added visual feedback on how your inputs are used in interpretations. Ignored words are grayed out; hovering over remaining words highlights how they're incorporated in the interpretation above.

![Ask Data mapping.](/tableau/current/en-us/online/en-us/Img/ask_data_mapping.gif)

### Edit field descriptions for Ask Data lenses

Lens authors can now customize the description that appears when users hover over a field, better explaining its purpose to the audience of lens users. To change a Description entry, click the pencil icon to the right of a field name.

![A dashboard with the Order Profitable? value selected and the following description highlighted: a level of detail expression that calculates profitability for each order.](/tableau/current/en-us/online/en-us/Img/ask_data_description.png)

Added in June 2021

### Tableau with MFA

As the security landscape evolves and threats that can compromise user credentials grow more common, it's important to implement strong security measures to protect your organization and users. If your organization doesn’t work directly with an single sign-on (SSO) identity provider (IdP), you can enable multi-factor authentication (MFA) with Tableau authentication to better secure your user sign-in process.

For more information, see one of the following:

- If you’re a site admin, see [About multi-factor authentication and Tableau Cloud](https://help.tableau.com/current/online/en-us/security_auth.htm#mfa_requirement).
- If you’re a user, see [Register for multi-factor authentication](https://help.tableau.com/current/online/en-us/to_signin.htm#mfa_register_user).

### Streamlined site settings for Ask Data

Streamlined site settings for Ask Data now disable or enable the feature site-wide for all data sources. If it's enabled site-wide, indexing frequency remains customizable for each data source. For more information, see [Disable or Enable Ask Data for a Site](https://help.tableau.com/current/online/en-us/ask_data_enable.htm).

### Organize items in a collection

Collections are like playlists that let users organize content in a way that is meaningful to them. Viewers, Explorers, and Creators can all create and share collections. For more information, see [Organize Items in a Collection](https://help.tableau.com/current/pro/desktop/en-us/collections.htm).

Note that if you participated in the limited preview for collections, the site setting to control public collections no longer exists. Now, permissions for collections are controlled the same way as other types of content. For more information, see [Permissions for Collections](https://help.tableau.com/current/online/en-us/permissions.htm#collections).

### Create workbooks with Salesforce data

You can now integrate Salesforce data into Tableau Cloud to create starter content for users on your site. Once you connect to Salesforce, Tableau publishes ready-to-use workbooks and data sources to help jumpstart analysis into your Sales and Service Clouds. For more information, see [Create Workbooks with Salesforce Data](https://help.tableau.com/current/online/en-us/to_connect_salesforce.htm).

### Configure settings for extracts in web authoring

You can now configure settings for extracts that you create in Web Authoring. Optionally, configure options to tell Tableau how to store, define filters for, and limit the amount of data in your extract. For more information, see [Create Extracts on the Web](https://help.tableau.com/current/online/en-us/datasource_extract.htm) .

### Bring Einstein Discovery predictions into your Prep flows on the web

Beginning with version 2021.2, you can bring prediction models built in Einstein Discovery directly into your Prep flows on the web.

**Note**: You must have a Salesforce license and user account that is configured to access Einstein Discovery to use this feature.

With the power of machine learning and artificial intelligence, you can bulk score your flow data and generate new fields for predicted outcomes at the row level, as well as add top predictors and recommended improvement fields to include data about which fields contributed to the predicted outcome. Add a Prediction step to your flow, sign into Einstein Discovery and choose from deployed models, and apply them to your flow data. Then generate your flow output and use the new data source to analyze the predicted outcomes in Tableau. This feature was first introduced in Tableau Prep Builder in version 2021.1.3. For more information, see [Add Einstein Discovery Predictions to your flow](https://help.tableau.com/current/prep/en-us/prep_predictions.htm) in the Tableau Prep help and [Create and Interact with Flows on the Web](https://help.tableau.com/current/online/en-us/web_author_flows.htm).

### Multiple analytics extensions in a site

Beginning with version 2021.2, you can now create multiple analytics extensions connections for each site. This means that organizations with different language or connection requirements can use analytics extensions on the same Tableau Server site, with different workbooks using different connections. For more information on configuring analytics extensions for your site, see [Configure Connections with Analytics Extensions](https://help.tableau.com/current/online/en-us/config_r_tabpy.htm). For details on using analytics extensions, see [Pass Expressions with Analytics Extensions](https://help.tableau.com/current/pro/desktop/en-us/r_connection_manage.htm) (Tableau Desktop and Web Authoring Help).  
  
**Note:** As of 2021.2, Einstein Discovery analytics extensions are still limited to one per site.

### Share explanations from Explain Data in published dashboards

Explain Data has a reimagined user interface optimized for a broader audience of business users. Authors (Creators or Explorers with editing permissions) can now enable Explain Data for viewers of dashboards and sheets in published workbooks. Viewers can select a mark of interest in the view and run Explain Data to explore their data more deeply than before.

Access to Explain Data in viewing mode is not enabled by default, so authors will need to enable this option. For information on how to enable Explain Data in viewing mode, see [Control Access to Explain Data](https://help.tableau.com/current/online/en-us/explain_data_control_access.htm#EnableExplainData).

For more information on Explain Data, see [Discover Insights Faster with Explain Data](https://help.tableau.com/current/online/en-us/explain_data.htm), [Get Started with Explain Data](https://help.tableau.com/current/online/en-us/explain_data_basics.htm), and [Requirements and Considerations for Using Explain Data](https://help.tableau.com/current/online/en-us/explain_data_requirements.htm#Control).

### Configure custom OAuth

As a site admin, you can now configure custom OAuth clients for your site to override default OAuth clients. For more information, see [Configure custom OAuth](https://help.tableau.com/current/online/en-us/protected_auth.htm#custom_oauth_server).

### Keep more data fresh using Bridge

Bridge adds support for the following connectors:

- Alibaba AnalyticsDB for MySQL
- Alibaba Data Lake Analytics
- Databricks
- Denodo
- Impala
- Kyvos

For more information about Bridge connectivity, see [Connectivity with Bridge](https://help.tableau.com/current/online/en-us/to_sync_local_data.htm).

### Explore new Admin Insights data sources

Get more visibility into your Tableau Cloud site with new Admin Insights data sources. You can now connect to the Groups data source to identify the group membership of users or the Site Content data source for governance information about content items on your site. For more information, see [Use Admin Insights to Create Custom Views](https://help.tableau.com/current/online/en-us/adminview_insights.htm).

### Tableau Catalog - part of Data Management

**Add Field Descriptions** - You can add descriptions for fields in a published data source that then display in the Description column on the data source page Lineage tab. You can also see the description on the Data tab when you build a visualization. For more information, see [Describe fields in a published data source](https://help.tableau.com/current/pro/desktop/en-us/qs_content_page.htm#describe-fields-in-a-published-data-source) in the Tableau Desktop and Web Authoring Help.

**Data Quality Warning Updates**

- **Formatted text support for warning messages** - When you create or edit a data quality warning message, you can format the text with bold, underline, and italics, and include a link or an image. For more information, see [Set a Data Quality Warning](https://help.tableau.com/current/online/en-us/dm_dqw.htm#how-to-set-a-quality-warning).
- **Message required for warnings** - When you create a data quality warning, you're now required to enter a message to display to users. (This doesn't apply to warnings generated when you set Tableau to monitor for extract refresh or flow failures.) For more information, see [Set a Data Quality Warning](https://help.tableau.com/current/online/en-us/dm_dqw.htm#how-to-set-a-quality-warning).

**Inherited descriptions appear in Tableau Desktop** - When a description for a field exists upstream from the field, it now appears in Tableau Desktop with information about where the description is inherited from. For more information, see [Describe fields in a published data source](https://help.tableau.com/current/pro/desktop/en-us/qs_content_page.htm#describe-fields-in-a-published-data-source) in the Tableau Desktop and Web Authoring Help.

**Full table name appears** - The table's full name has been added to the table page.

**Filter by tags** \- You can now filter databases, files, and tables by tags in the Connect To dialog box.

**Filter by embedded or non-embedded** - On the External Assets page, you can filter databases, files, and tables by asset category: embedded or non-embedded.

### Create parameter actions on the web

You can now create parameter actions in both Tableau Cloud and Tableau Server. When you create a parameter action, you customize how data is displayed in your viz. And users can change a parameter value by interacting directly with your viz. For more information, see [Parameter Actions](https://help.tableau.com/current/pro/desktop/en-us/actions_parameters.htm).

### Create set actions on the web

You can now create set actions in both Tableau Cloud and Tableau Server. Use sets to define a subset of data, and then use set actions to control how members in a set compare to other data in the view. For more information, see [Set Actions](https://help.tableau.com/current/pro/desktop/en-us/actions_sets.htm).

Added in April 2021

### Salesforce Authentication

If your organization uses Salesforce, you can enable Tableau Cloud to use Salesforce accounts for single sign-on with OpenID Connect. When you enable Salesforce authentication, users are directed to the Salesforce sign-in page to enter their credentials, which are stored and managed in Salesforce. Minimal configuration may be required. See [Salesforce Authentication](https://help.tableau.com/current/online/en-us/security_auth_sfdc.htm).

Added in March 2021

### See new comment and share notifications in redesigned notification center

Users can now see notifications for new comments and shares by selecting the bell icon in the top right corner of their Tableau site. The redesigned notification center also displays updates for flows and extract jobs. With this update, old notifications will continue to be sent by email, but will not appear in the notification center. To continue receiving older notifications via email, navigate to site settings. Under Manage Notifications, select Email for each notification type. For more information, see [Tour Your Tableau Site](https://help.tableau.com/current/pro/desktop/en-us/navigating.htm). For settings information, see [Site Settings Reference](https://help.tableau.com/current/online/en-us/sites_add.htm).

### Tableau Catalog - part of Data Management

**Automated data quality warning** - You can set Tableau to monitor for extract refresh failures and for flow run failures. When a failure occurs, Tableau generates a data quality warning that displays to users. For more information, see [Set a Data Quality Warning](https://help.tableau.com/current/online/en-us/dm_dqw.htm).

**Quick search results expanded** - Quick search results now include tags on external assets.

#### Add Einstein Discovery predictions to Tableau dashboards

With the new Einstein Discovery dashboard extension, as users select marks in a view, they see dynamic updates to predictions and suggestions to improve predicted outcomes. Authors can drag the Extension object onto the dashboard canvas, select Einstein Discovery from the extensions gallery, and then configure the extension in Tableau Cloud. For more information, see [Explore Predictions in Tableau with the Einstein Discovery dashboard extension](https://help.tableau.com/current/pro/desktop/en-us/einstein_discovery_dashboard_extension.htm).

For information on required licenses, access, and permissions in Salesforce and Tableau, see [Requirements for access](https://help.tableau.com/current/pro/desktop/en-us/einstein_discovery_predictions.htm#Requirem).

For an introduction to Einstein Discovery in Tableau, see the [Einstein Discovery in Tableau](https://www.tableau.com/products/add-ons/einstein-discovery) page and [demo](https://www.tableau.com/learn/webinars/einstein-discovery-tableau-demo) on [tableau.com](https://www.tableau.com/).

For details on configuration steps required in order to enable the Einstein Discovery dashboard extension, see [Configure Einstein Discovery Integration](https://help.tableau.com/current/online/en-us/config_einstein_extensions.htm).

Added in December 2020

### Create extracts on the web

Now you can create extracts directly in web authoring, without using Tableau Desktop. For more information, see [Create Extracts on the Web](https://help.tableau.com/current/online/en-us/datasource_extract.htm) . You can extract new workbooks in addition to existing workbooks. Optionally, the extract creation can run in the background and you can be notified when it's completed. This will let you close your authoring session while the extract is being created, which can be helpful with large extracts that might take a long time.

### Create and interact with flows on the web

You can now create flows to clean and prepare your data using either Tableau Prep Builder, Tableau Server, or Tableau Cloud. Connect to your data, build a new flow, or edit an existing flow and your work is automatically saved every few seconds as you go.  Create draft flows that are only available to you or publish your flow to make it available for others. Run your individual flows right from the web or run your flows automatically on a schedule using Tableau Prep Conductor if you have Data Management capabilities. For more information, see [Create and Interact with Flows on the Web](https://help.tableau.com/current/online/en-us/web_author_flows.htm).

### Organize items in a collection (limited preview)

Collections are like playlists that let you organize your Tableau content. Create a private collection for personal reference, or make a public collection that can be viewed by other users on your site. For more information, see [Organize Items in a Collection](https://help.tableau.com/current/pro/desktop/en-us/collections.htm).

As a Tableau administrator, you can control whether users can set collections to public by changing the site setting Allow public collections.

Collections are available as a limited preview for Tableau Cloud. You won’t see collections unless your site is part of the preview. If you’re a Tableau administrator who would like to join the preview, [sign up here](https://www.surveymonkey.com/r/WPJSL6D).

### Tableau Catalog updates - part of Data Management

Tableau Catalog is included in the separately licensed Data Management capabilities for Tableau Server and Tableau Cloud. For more information, see [About Tableau Catalog](https://help.tableau.com/current/online/en-us/dm_catalog_overview.htm).

The following features are included in this release:

**Data Quality Warning History admin view** - Site administrators can see how data quality warnings are being used on the site using the pre-built admin view, Data Quality Warning History. For more information see [Data Quality Warning History](https://help.tableau.com/current/online/en-us/dm_adminview_dqw.htm).

**See quality warning details in Tableau Desktop** - Tableau Desktop users can hover over the warning icon on the Data tab to see details about the data quality warnings affecting the data in their workbook. For more information, see [Set a Data Quality Warning](https://help.tableau.com/current/online/en-us/dm_dqw.htm).

**Metrics appear in lineage and show data quality warnings** - Data quality warnings now appear on metrics affected by a warning. Metrics also appear in the Lineage tool, enabling you to see how a metric might be affected by data changes when performing impact analysis. For more information, see [Create and Troubleshoot Metrics (Retired)](https://help.tableau.com/current/online/en-us/metrics_create.htm#metrics-appear-in-tableau-catalog).

### Tableau Prep Conductor updates - part of Data Management

Now, Data Management is only needed to schedule and monitor flows with Tableau Prep Conductor. Other flow-related tasks no longer require you to have Data Management. For more information, see [Tableau Prep Conductor](https://help.tableau.com/current/online/en-us/prep_conductor_online_intro.htm).

### Analytics extensions

Analytics extensions allow you to extend Tableau dynamic calculations in a workbook with languages like R and python, and with other tools and platforms. These settings endpoints enable you to configure analytics extensions on your site in Tableau Cloud. See [Configure Connections with Analytics Extensions](https://help.tableau.com/current/online/en-us/config_r_tabpy.htm).

### Ask Data Usage and Adoption admin view

You can now see how users engage with Ask Data on a site, using the new Ask Data Usage admin view. The dashboard highlights the top Ask Data users, data sources, and data source owners, along with headline value metrics. For more information, see [Ask Data Usage](https://help.tableau.com/current/online/en-us/adminview_ask_data_usage.htm).

Added in September and October 2020

### Bridge (legacy) schedules have moved to a new location

For an extract data source that needs to use a Bridge (legacy) schedule to keep data fresh, you can find and configure a Bridge (legacy) schedule from its new location in the actions menu on the data source page. For more information, see [Set Up a Private Network Refresh Schedule](https://help.tableau.com/current/online/en-us/to_sync_schedule.htm).

![Tableau Bridge dropdown menu with option to schedule with Bridge.](/tableau/current/en-us/online/en-us/Img/bridge_schedule_leg_actions_menu.png)

**Note:** Recommended schedules have not changed location and continue to be integrated with Online refresh schedules. However, Recommended schedules is no longer labeled as "Recommended" to better reflect the integration. All the Bridge-related updates described here have been made to support the new Online [scheduling experience](https://help.tableau.com/current/online/en-us/schedule_add.htm#Add).

### Custom Extract Refresh schedules

Extract refresh scheduling is now fully customizable and no longer need to be selected from an pre-populated list of schedules. You now have the ability to create and manage customized hourly, daily, weekly, and monthly schedules for the extract refreshes.

For more information, see [Schedule Refreshes on Tableau Cloud](https://help.tableau.com/current/online/en-us/schedule_add.htm).

### Turn off Web Page objects

To prevent Web Page objects in dashboards from displaying target URLs, deselect Enable Web Page Objects in the site settings.

Added in August 2020

### Set the Site Time Zone for Extracts

The default time zone for extract-based data sources in a site is Coordinated Universal Time (UTC). Site administrators can now choose to set a different time zone.

For more information, see [Change Time Settings](https://help.tableau.com/current/online/en-us/tz_for_extracts.htm).

### Automatically Suspend Extract Refreshes for Inactive Workbooks

To save resources, Tableau can automatically suspend extract refresh tasks for inactive workbooks. This feature applies to full extract refreshes only, not to incremental extract refreshes. This feature only applies to refresh schedules that run weekly or more often.

For more information, see [Automatically Suspend Extract Refreshes for Inactive Workbooks and Data Sources](https://help.tableau.com/current/online/en-us/extract_auto_suspend.htm).

### Manage Licenses for User Groups with Grant Role on Sign In

Administrators can set a minimum site role for user groups and choose Grant role on sign in when creating or modifying that user group. Enabling Grant role on sign in reduces manual work to manage licenses, since administrators can designate site role capabilities by group, and provision licenses when a user actually needs it. By waiting to grant licenses until users sign in, administrators can streamline license provisioning, without granting licenses to inactive users. For more information, see [Grant License on Sign In](https://help.tableau.com/current/online/en-us/grant_role.htm).

### Tag Stale Content for Archiving

The Stale Content Admin view that was introduced in 2020.2, now has an added functionality that allows you to tag content as stale. You can then choose to archive the tagged content. For more information, see Stale Content.

### Tableau Catalog updates - part of Data Management

Tableau Catalog is included in the separately licensed Data Management for Tableau Server and Tableau Cloud. For more information about Tableau Catalog, see [About Tableau Catalog](https://help.tableau.com/current/online/en-us/dm_catalog_overview.htm).

The following features are included in this release:

**See data quality warnings in Tableau Desktop** - When you open a workbook in Tableau Desktop that has a data quality warning, the warning icon (either a blue circle or a yellow triangle with an exclamation point) appears on the Data tab on the sheet page of the workbook. For more information, see [Set a Data Quality Warning](https://help.tableau.com/current/online/en-us/dm_dqw.htm)

**'Sensitive data' warning type added** - You can use this new warning type to set a data quality warning for sensitive data in your organization. For more information, see [Set a Data Quality Warning](https://help.tableau.com/current/online/en-us/dm_dqw.htm)

**Embedded assets are listed in External Assets** - You can now see embedded assets listed in the External Assets page. For more information, see [Use Lineage for Impact Analysis](https://help.tableau.com/current/online/en-us/dm_lineage.htm#embedded-asset-appears-in-external-assets).

**Tag external assets** - Add tags to databases, tables, and columns, which enables you to, among other things, tag tables and columns with personally identifiable information (PII). For more information, see [Tag Items](https://help.tableau.com/current/pro/desktop/en-us/tags.htm) in Tableau Desktop and Web Authoring Help.

### Web authoring and interaction with views

New features and enhancements related to web authoring and interacting with views on the web are listed in [What's New in Tableau for Users](https://help.tableau.com/current/pro/desktop/en-us/whatsnew_previous_versions_desktop_webauthor.htm#version-20203) and [Web Authoring and Tableau Desktop Feature Comparison](https://help.tableau.com/current/pro/desktop/en-us/server_desktop_web_edit_differences.htm). For topics related to web authoring and interacting with views, see [Using Tableau on the Web](https://help.tableau.com/current/pro/desktop/en-us/web_author_home.htm).

Added in June 2020

### Tableau Bridge

**No Bridge upgrade or installation required – for publishers**

For publishers working exclusively with data sources that connect to on-premises relational data, you no longer need to maintain your current client or upgrade to the latest. As long as you migrate your refresh schedules using Recommended schedules (next bullet), and your admin has installed and set up at least one Bridge 2020.2 client, you’re all set. For more information, see [Set Up a Private Network Refresh Schedule](https://help.tableau.com/current/online/en-us/to_sync_schedule.htm).

**Integrated refresh schedules**

Refresh schedules for Bridge are now integrated with Tableau Cloud refresh schedules. For publishers, integrated refresh schedules, called Recommended schedules, mean:

- You have more control and flexibility to manage your own data sources.
- Your dependence on site admins is reduced for certain data source management tasks like updating connections credentials.

![The Schedule an Extract Refresh dialog with recommended refresh schedules.](/tableau/current/en-us/online/en-us/Img/bridge_schedule_rec.png)

For more information, see [Bridge refresh schedules versus Bridge legacy schedules](https://help.tableau.com/current/online/en-us/to_sync_schedule.htm#schedules).

**Keep private cloud data fresh**

Use Bridge to keep cloud data, accessible only from inside a private network, fresh. For more information, see [Connect to Private Cloud Data](https://help.tableau.com/current/online/en-us/to_bridge_vpc.htm).

**Pooling enabled for extract refreshes**

Clients can pool extract refreshes, in addition to live queries, across all 2020.2 clients in the network. For site admins, pooling of extract refreshes means:

- You can focus on providing availability, throughput, and latency.
- You can optimize the composition of your client pool to match the characteristics of your live query and extract refresh workloads.

For more information, see [Configure Pools](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm).

**Updated Settings page**

For site admins, the simplified Bridge Settings page allows you to configure which clients to include or exclude from the pool and displays a warning icon to make it easier to know which clients need to be upgraded to the latest version. For more information, see [Configure Pools](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm#registered).

![A table displaying clients connection status.](/tableau/current/en-us/online/en-us/Img/bridge_settings_pooling_warning.png)

**Note:** The warning icon shows only when there is a newer client available for download. The warning icon is not an indication that there are issues with the client or related Bridge data sources.

Added in May 2020

### Site Capacity Updates for Extract Refreshes

To improve site performance and ensure a consistent scheduling experience, sites are allocated daily and concurrent extract refresh capacity. For more information, see [Tableau Cloud Capacity](https://help.tableau.com/current/online/en-us/to_site_capacity.htm).

### Use relationships to combine data for multi-table analysis

Relationships are a new, flexible way to combine data for multi-table analysis in Tableau. Data sources now support multi-table data models in a new logical layer. Tableau recognizes the separate tables in your data source and performs aggregations at the native level of detail for each table.

Creators can combine tables using relationships. Using relationships between logical tables makes it easier to explore and analyze multi-table data at the right level of detail, without having to write specialized calculations to control aggregations like averages and totals.

You do not need to specify join types for relationships; during analysis Tableau automatically selects the appropriate join types based on the fields and context of analysis in the worksheet.

**Note**: Your workbook must use an embedded data source for you to be able to edit relationships in the Data Source page in web authoring in Tableau Server or Tableau Cloud. You cannot edit the data model of a published data source.

In support of multi-table analysis, several parts of the Tableau interface have changed. The Data Source page (canvas, data grid), View Data window, and the Data pane in the worksheet have all been updated to support a multi-table analysis experience. For more information, see [Changes to different parts of the interface](https://help.tableau.com/current/pro/desktop/en-us/datasource_datamodel_whatschanged.htm#data-source-page-changes).

**Note**: View Data column order has changed in Tableau 2020.2 and later. This change is required to support relationships and logical tables. For details, see [View Data column order changes in Tableau 2020.2 and later](https://help.tableau.com/current/pro/desktop/en-us/datasource_datamodel_whatschanged.htm#ViewDataColOrderChange).

For more information about relationships and changes to data sources, see these topics:

- [What's Changed with Data Sources and Analysis in 2020.2](https://help.tableau.com/current/pro/desktop/en-us/datasource_datamodel_whatschanged.htm)
- [Questions about Relationships, the Data Model, and Data Sources in 2020.2](https://help.tableau.com/current/pro/desktop/en-us/datasource_datamodel_faq.htm)
- [The Tableau Data Model](https://help.tableau.com/current/pro/desktop/en-us/datasource_datamodel.htm)
- [Relate Your Data](https://help.tableau.com/current/pro/desktop/en-us/relate_tables.htm) and [Optimize Relationships Using Performance Options](https://help.tableau.com/current/pro/desktop/en-us/datasource_relationships_perfoptions.htm)
- [How Analysis Works for Multi-table Data Sources that Use Relationships](https://help.tableau.com/current/pro/desktop/en-us/datasource_multitable_analysis_overview.htm)
- [Troubleshoot Multi-table Analysis](https://help.tableau.com/current/pro/desktop/en-us/datasource_multitable_analysis_overview.htm#Troubles)
- [Walkthrough: Don't Be Scared of Relationships](https://help.tableau.com/current/pro/desktop/en-us/datasource_dont_be_scared.htm)

Also see this Tableau blog post: [Relationships, part 1: Introducing new data modeling in Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)

### Create metrics to track data

Metrics help users track changes to their data. Users can create metrics from a view and use them to monitor key numbers like daily sales. For information on how users create metrics, see [Create and Troubleshoot Metrics (Retired)](https://help.tableau.com/current/online/en-us/metrics_create.htm).

![Multiple metrics in a grid](/tableau/current/en-us/online/en-us/Img/metrics_grid.png)

Tableau Cloud administrators can ensure that users are able to create metrics or disable metrics for the site. For more information, see [Set Up for Metrics](https://help.tableau.com/current/online/en-us/metrics_admin.htm).

### Add a Set Control to let users quickly modify the members of a set

With a Set Control, your audience can select the members of a set without necessitating edit mode. Users can simply add or remove set members by interacting directly with the card in the view. Coupled with Set Actions, you have two powerful, complementary features that make it easy to visualize the set you’re interested in.

For more information, see [Create Sets](https://help.tableau.com/current/pro/desktop/en-us/sortgroup_sets_create.htm), or check out this blog post, [Powerful analytics in a user-friendly package with the set control](https://www.tableau.com/about/blog/2020/4/powerful-analytics-user-friendly-package-set-control).

### Add or remove values from a set by interacting directly with the viz

Now, using Set Actions, you and your audience can use the viz itself to incrementally add values to or remove values from a set. Simply interact with the viz and choose which marks to include or exclude. Coupled with the new Set Control feature, you have two powerful ways to gain deeper insights into your data.

For more information, see [Set Actions](https://help.tableau.com/current/pro/desktop/en-us/actions_sets.htm).

### Upload and open workbooks with a browser

Users can now upload a Tableau workbook to your Tableau site without publishing through Tableau Desktop, the REST API, or TabCmd. In a Tableau site, users with a Creator or Explorer (can publish) site role can select New > Workbook Upload to upload a .twb or .twbx file (up to 50 MB) to a project. For more information, see [Upload Workbooks to a Tableau Site](https://help.tableau.com/current/pro/desktop/en-us/upload.htm).

![A menu with options to create a new project, workbook, or flow, or to upload an existing workbook.](/tableau/current/en-us/online/en-us/Img/uploadworkbook.png)

### Access Dashboard Starters from Home in Tableau Cloud

Site Administrator Creators can now access Dashboard Starters from the Home page in Tableau Cloud. Use these pre-designed dashboards to quickly visualize data from common business applications like Salesforce or ServiceNow ITSM. For more information, see [Use Accelerators to Quickly Visualize Data](https://help.tableau.com/current/online/en-us/accelerators.htm).

### Tableau Catalog updates - part of Data Management

Tableau Catalog is included in separately licensed Data Management capabilities for Tableau Server and Tableau Cloud. For more information about Tableau Catalog, see [About Tableau Catalog](https://help.tableau.com/current/online/en-us/dm_catalog_overview.htm).

The following features are included in this release:

**Raise the visibility of important warnings** \- You can set a data quality warning to be highly visible, so that users of a visualization that's affected by the warning see a notification, and the warning displays in a more prominent yellow color elsewhere in Tableau. For more information, see [Set a Data Quality Warning](https://help.tableau.com/current/online/en-us/dm_dqw.htm) and "Use Data Details to see visualization information" in [Explore and Analyze Data in a View](https://help.tableau.com/current/pro/desktop/en-us/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information) in the Tableau Desktop and Web Authoring Help..

**Dashboards appear in the Lineage pane** - When you select the Dashboards item in the lineage, you can see a list of downstream dashboards. For more information, see [Use Lineage for Impact Analysis](https://help.tableau.com/current/online/en-us/dm_lineage.htm).

**Filter external assets on Certified and data quality warnings** - In addition to using search to narrow down your choices on External Assets, you can now filter databases, files, and tables by Certified and by data quality warnings.

**More filters when connecting** \- When you connect to data, you can filter databases and table on connection type.

### More information on what's new

Other new features and enhancements related to web authoring and interacting with views on the web are listed in [What's New in Tableau for Users](https://help.tableau.com/current/pro/desktop/en-us/whatsnew_previous_versions_desktop_webauthor.htm#version-20202) and [Web Authoring and Tableau Desktop Feature Comparison](https://help.tableau.com/current/pro/desktop/en-us/server_desktop_web_edit_differences.htm). For topics related to web authoring and interacting with views, see [Using Tableau on the Web](https://help.tableau.com/current/pro/desktop/en-us/web_author_home.htm).

Added in February 2020

### Refresh parameters automatically with dynamic parameters

Now you can set a parameter’s current value to be the result of a single-value, view-independent calculation. In addition, you can refresh a parameter's list of values (or domain) based on a data source column. This means that each time the workbook is opened and Tableau connects to the data source referenced by the parameter, every place in the workbook that references the parameter will use the latest value or domain.

For more information, see [Create Parameters](https://help.tableau.com/current/pro/desktop/en-us/parameters_create.htm).

### Automate user provisioning and group synchronization through an external identity provider

You can automate adding or removing users from Tableau Cloud or adding or removing members from groups using your identity provider (IdP). Tableau Cloud IdP user management uses the System for Cross-domain Identity Management (SCIM) standard, which is an open standard for automating the exchange of user identity information. Currently we support SCIM with the following IdPs:

- Okta
- OneLogin

SCIM is used to provision users in cloud applications such as Tableau Cloud. Cloud IdPs centrally manage user identities, including assigning users to applications and groups. The IdP uses the SCIM standard to ensure that “downstream” applications are kept in sync with the provisioning assignments set up with the IdP. Managing users in this way improves security, and can greatly reduce the amount of manual work that Tableau Cloud site administrators need to do to manage site users and group membership.

For more information, see [SCIM](https://help.tableau.com/current/online/en-us/scim_config_online.htm).

### Support for login-based license management

Login-based license management, helps you manage licensing for users with Creator roles on Tableau Server and Tableau Cloud. Users with Explorer or Viewer roles cannot use this feature. If you’re using Role Based Subscriptions with Tableau Server or Tableau Cloud, you can simplify your license management using login-based license management to eliminate separate Tableau Desktop and Tableau Prep Builder product keys. You only need to manage one or more product keys for on-premises Tableau Server, or in the case of Tableau Cloud, you don’t need to manage any product keys at all.

For more information, see [Activate Tableau using Login-based license management](https://help.tableau.com/current/online/en-us/license_lblm.htm).

### Updates for Permission Dialog

Set permissions faster with the new permissions dialog. New permission [templates](https://help.tableau.com/current/online/en-us/permissions.htm#templates) and capability groupings match common user scenarios. Editing permission rules is easier than ever with direct editing—double click to enter edit mode. Search for groups and users simultaneously without preselecting your choice. [Copy](https://help.tableau.com/current/online/en-us/permissions.htm#copy-and-paste-permissions) a custom permission rule and paste it for another group or user. And hand off project management to [Project Leaders](https://help.tableau.com/current/online/en-us/permissions.htm#set-a-project-leader) more intuitively with the new setting. For more information on permissions, see [Permissions](https://help.tableau.com/current/online/en-us/permissions.htm).

### Lock nested projects

Regulating permissions is now more flexible. Project permissions can be locked independently for nested projects. Top-level projects can act as organizational containers for projects with different permission models. Non-admins can create new locked projects. For more information, see [Lock content permissions](https://help.tableau.com/current/online/en-us/permissions.htm#lock-content-permissions).

### **Run Now** Setting

This new setting allows Administrators to configure whether to allow or block users from manually running extract refreshes, flows runs, and subscriptions. The Run Now settings are on the General settings page, and by default, is selected to allow users to run jobs manually.

### Tableau Catalog updates - part of Data Management

Tableau Catalog is included in the separately licensed Data Management capabilities for Tableau Server and Tableau Cloud. For more information about Tableau Catalog, see [About Tableau Catalog](https://help.tableau.com/current/online/en-us/dm_catalog_overview.htm).

The following features are included in this release:

**Added connectors** - Connect to more data from external assets. We've added support for the following connectors: Google Big Query, Google Drive, Google Sheets, Box, Dropbox, and OneDrive.

**Create workbooks** - Create a workbook from the External Assets page or from a database or table page for Catalog-supported connections. For more information, see "Tableau Catalog users create workbooks from external assets" in [Creators: Get Started with Web Authoring](https://help.tableau.com/current/pro/desktop/en-us/getstarted_web_authoring.htm#tableau-catalog-users-create-workbooks-from-external-assets) in the Tableau Desktop and Web Authoring Help.

**Filter on Certified and data quality warnings** - Filter data sources, databases, files, and tables by Certified, filter data sources by connections, and filter databases and tables by data quality warnings. For more information, see "Open the Connect to Data page" in [Creators: Connect to Data on the Web](https://help.tableau.com/current/pro/desktop/en-us/creator_connect.htm#open-the-connect-to-data-page), or "Connect from Tableau Desktop" in [Connect to Data by Using Tableau Server or Tableau Cloud](https://help.tableau.com/current/pro/desktop/en-us/examples_tableauserver.htm#connect-from-tableau-desktop) in the Tableau Desktop and Web Authoring Help.

**Enhanced Data Details pane** -

- See a sparkline with the number of times a sheet or dashboard was viewed over the last 12 weeks.
- Easily see that there are Warnings on a view.
- Expand a field to see its metadata, such as a description or calculation.
- When a field in a workbook inherits its description, see where the description comes from.
    
    For more information, see "Use Data Details to see visualization information" in [Explore and Analyze Data in a View](https://help.tableau.com/current/pro/desktop/en-us/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information) in the Tableau Desktop and Web Authoring Help.

Added in October 2019

### Web authoring and interaction with views

For a comprehensive list of new features and enhancements related to web authoring and interacting with views on the web, see the features listed under "Prepare, Author, and View Data on the Web" in [What's New in Tableau for Users](https://help.tableau.com/current/pro/desktop/en-us/help.htm#whatsnew_desktop.htm) and [Web Authoring and Tableau Desktop Feature Comparison](https://help.tableau.com/current/pro/desktop/en-us/help.htm#server_desktop_web_edit_differences.htm). For topics related to web authoring and interacting with views, see [Using Tableau on the Web](https://help.tableau.com/current/pro/desktop/en-us/help.htm#web_author_home.htm).

### Recommendations for views

Tableau Cloud now provides recommendations for views to help users discover relevant content. To learn more about these recommendations, see [Discover Recommended Views](https://help.tableau.com/current/pro/desktop/en-us/recommendations.htm).

You can control whether recommendations appear on your site, or whether user names appear on recommendation tooltips, by adjusting the options under Recommendations for Views on the Settings page.

### Table visualization enhancements

Authors can now create wide tables with up to 50 columns. Wide tables with discrete fields can also now be scrolled horizontally. For more details, see [Define Table Structure](https://help.tableau.com/current/pro/desktop/en-us/formatting_tableoptions.htm). Also, see this post on [50-column tables](https://datavis.blog/2019/10/07/50-column-tables/) from Tableau Public Ambassador Marc Reid on the [datavis.blog](https://datavis.blog/).

### Create extracts on the web

Now you can create extracts in the browser, without using Tableau Desktop. For more information, see [Create Extracts on the Web](https://help.tableau.com/current/online/en-us/datasource_extract.htm) . You can also use the new `createextracts` and `deleteextracts` commands in tabcmd to create or delete extracts for a published workbook or data source. For more information, see [tabcmd Commands](https://help.tableau.com/current/online/en-us/tabcmd_cmd.htm).

### Get view load times with Admin Insights (beta)

Included with the latest version of Admin Insights, is the Viz Load Time Drilldown dashboard and the TS Web Requests data source. You can use both resources to help users who are authoring views better understand the experience of the users who are consuming those views. For more information, see [Explore the pre-built workbook](https://help.tableau.com/current/online/en-us/adminview_insights.htm#dashboards) and [Use Admin Insights to Create Custom Views](https://help.tableau.com/current/online/en-us/adminview_insights.htm#datasources).

The dashboard and data source are available to you as in-release beta features _by request_. To join the beta or provide thoughts and ideas about the new Admin Insights content, sign in to the [Early Feedback](https://prerelease.tableau.com/key/online_admin) site.

### Disable email notifications when Tableau Bridge clients aren't running

If scheduled refreshes appear to be running outside of schedule or if you want to stop notifications you receive about clients not running, you can disable email notifications. For more information, see [Change the Bridge Client Settings](https://help.tableau.com/current/online/en-us/to_sync_change_computer_site.htm#notrunning).

### Request access

Users can now request access to see a project, workbook, or view when they don’t have viewing permission. When someone requests access to content, Tableau routes an email to the person who controls permissions for that content with information about the request and instructions on making access changes. For information on managing permissions, see [Permissions](https://help.tableau.com/current/online/en-us/permissions.htm).

### Limit visibility of user information

The User Visibility site setting lets administrators manage if users with Viewer and Explorer site roles see other users and groups on the site, which can be important for sites used by multiple clients. When User Visibility is set to Limited, Explorers and Viewers cannot see information about other users, including aliases, project ownership, comments, and more. Creators and administrators (including Site Administrator Explorers) can still view user information. By default, User Visibility is set to Full. For more information, see [Manage Site User Visibility](https://help.tableau.com/current/online/en-us/user_visibility.htm).

### Enable or disable Ask Data for a site

As a site administrator, you can control the availability of Ask Data in the General area of site settings. For more information, see [Disable or Enable Ask Data for a Site](https://help.tableau.com/current/online/en-us/ask_data_enable.htm).

### Manage Sandboxed Extensions

Tableau now supports Sandboxed extensions, which are a new type of dashboard extension that run in a protected environment hosted by Tableau. Like Network-enabled extensions, Sandboxed extensions are web applications that run in custom dashboard zones and can interact with the rest of the dashboard using the [Tableau Extensions API](https://tableau.github.io/extensions-api/). While Network-enabled extensions have full access to the web, Sandboxed extensions can’t share data or make network calls outside of Tableau. Sandboxed extensions provide a new level of security for Tableau users and administrators.

To learn more about controlling extensions, see [Manage Dashboard and Viz Extensions in Tableau Cloud](https://help.tableau.com/current/online/en-us/dashboard_extensions_server.htm). To learn more about extension security and strategies for deployment, see [Extension Security](https://help.tableau.com/current/server/en-us/security_extensions.htm) in Tableau Server Help.

Added in September 2019

### Support for Italian added

Tableau has added support for Italian. You can now set Tableau to display the user interface in one of eleven languages:

- Chinese (Simplified)
- Chinese (Traditional)
- English (United Kingdom)
- English (United States)
- French
- German
- Italian
- Japanese
- Korean
- Portuguese
- Spanish

For more information, see [Change language and locale](https://help.tableau.com/current/pro/desktop/en-us/useracct.htm#change-language-and-locale) in the Tableau User Help.

In addition to supporting Italian in all Tableau products, the Help is also available in these languages. To read the help in your preferred language, navigate to the bottom of the [Tableau Help](https://www.tableau.com/support/help) page on the Tableau website, and select the language from the footer.

![Menu of language options](/tableau/current/en-us/online/en-us/Img/language_footer_generic.png)

### Tableau Data Management

Data Management capabilities are available through a new license that helps customers manage Tableau content and data assets in their Tableau Server or Tableau Cloud environment. Tableau Prep Conductor and Tableau Catalog are included with Data Management. For more information, see [About Data Management](https://help.tableau.com/current/online/en-us/dm_overview.htm).

### Tableau Prep Conductor—part of the Data Management

Tableau Prep Conductor is included in the separately licensed Data Management capabilities for Tableau Server and Tableau Cloud. Tableau Prep Conductor leverages the scheduling and tracking functionality of Tableau Cloud so you can automate running flows to update the flow output instead of logging into Tableau Prep to manually run individual flows as your data changes. For more information, see [Tableau Prep Conductor](https://help.tableau.com/current/online/en-us/prep_conductor_online_intro.htm).

### Tableau Catalog features—part of the Data Management

Tableau Catalog is included in the separately licensed Data Management capabilities for Tableau Server and Tableau Cloud, making a variety of features available to you in the data management space. You can use Tableau Catalog to discover data, curate data assets, communicate data quality, perform impact analysis, and trace the lineage of data used in Tableau content. For more information, see [About Tableau Catalog](https://help.tableau.com/current/online/en-us/dm_catalog_overview.htm).

### Tableau Metadata API

If you're a developer and interested in accessing metadata indexed by or surfaced through Tableau Catalog, see the [Tableau Metadata API Help](https://help.tableau.com/current/api/metadata_api/en-us/index.html).

### Explore and inspect views with Explain Data

Inspect, uncover, and dig deeper into marks in a viz using Explain Data. Explain Data gives you a new window into your data by proposing statistical explanations for a selected mark, including potentially related data from the data source that isn't in the current view.

Creators and Explorers with editing permissions can use Explain Data when editing a view in Desktop, or editing a view on the web in Tableau Cloud or Tableau Server.

Explanations give you information and visualizations on the data points might be affecting the mark value. You can then open visualizations for further exploration. For more information, see [Inspect a View using Explain Data](https://help.tableau.com/current/pro/desktop/en-us/explain_data.htm) in Tableau User help.

![Select a mark and choose Explain Data to learn more about the underlying data.](/tableau/current/en-us/online/en-us/Img/explaindata_overview.gif)

### Ask Data improvements

Users can now embed Ask Data into HTML pages, adjust relative date filters, and see top and bottom outliers in context. For more information, see [Automatically Build Views with Ask Data](https://help.tableau.com/current/pro/desktop/en-us/ask_data.htm) in the Tableau User Help.

![Embed icon highlighted in a portion of a dashboard.](/tableau/current/en-us/online/en-us/Img/ask_data_embed.png)

Data source owners and Tableau administrators can now add synonyms for field values, in addition to field names. For more information, see [Optimize Data for Ask Data](https://help.tableau.com/current/pro/desktop/en-us/ask_data_optimize.htm) in the Tableau User Help.

![Industry field details window with 85 unique values expanded to show examples of industry values and their synonyms. For example, lenders and credit unions are shown as synonyms for the banking industry.](/tableau/current/en-us/online/en-us/Img/ask_data_value_synonyms_expanded.png)

### Job Management

Site administrators can now view, monitor, and manage jobs. For more information, see [Managing Background Jobs in Tableau Cloud](https://help.tableau.com/current/online/en-us/server_backgrounder_job_management.htm).  

Added in May 2019

### Select from ten different languages for Tableau

Tableau has added support for two new languages, Chinese (Traditional) and English (United Kingdom). You can now set Tableau to display the user interface in one of ten languages:

- Chinese (Simplified)
- Chinese (Traditional)
- English (United Kingdom)
- English (United States)
- French
- German
- Japanese
- Korean
- Portuguese
- Spanish

For more information, see [Change language and locale](https://help.tableau.com/current/pro/desktop/en-us/useracct.htm#change-language-and-locale) in the Tableau User Help.

In addition to supporting two new languages in all Tableau products, the Help is also available in these languages. To read the help in your preferred language, navigate to the bottom of the [Tableau Help](https://www.tableau.com/support/help) page on the Tableau website, and select the language from the footer.

![Menu of language options](/tableau/current/en-us/online/en-us/Img/language_footer.png)

### Help Design

A blue Send feedback icon is displayed in the bottom right corner of every Help page to make it easier for you to send feedback about the content in a topic. Click the icon to let us know if a topic is helpful to you, and also to comment on what needs improvement.  

### Use Admin Insights to create custom admin views

Enable the Admin Insights project for your site to create custom admin views about Tableau Cloud adoption, site traffic, license allocation, and more. For more information, see [Use Admin Insights to Create Custom Views](https://help.tableau.com/current/online/en-us/adminview_insights.htm).

### Configure email alerts for incomplete extract refreshes

As an extract data source owner whose scheduled refreshes are performed by Tableau Bridge, you can configure Tableau Cloud to send you email alerts for incomplete refreshes. For more information, see [Change the Bridge Client Settings](https://help.tableau.com/current/online/en-us/to_sync_change_computer_site.htm#refresh-alert).

### Tableau Bridge improvements

Here are some additional improvements made to the Tableau Bridge client and workflow.

- Access Tableau Bridge-related admin views from the client menu.
- Quickly identify whether live queries are supported directly from the client.
    
    ![A Tableau Bridge linked to your data sources with live connections disabled on site.](/tableau/current/en-us/online/en-us/Img/bridge_client_livequery_disabled.png)
- Receive email alerts when a scheduled refresh cannot start because the client is not running.  
    **Note:**  After Tableau Cloud's upgrade to 2019.2, some data source owners might see an influx of notifications about Tableau Bridge clients not running. For more information, see [Scheduled refreshes appear to be running outside of schedule:](https://help.tableau.com/current/online/en-us/to_bridge_troubleshoot.htm#notrunning).

### Ask Data improvements

For users, Ask Data now lets you ask questions in a conversational style, apply simple calculations, and create multiple sheets. For more information, see [Automatically Build Views with Ask Data](https://help.tableau.com/current/pro/desktop/en-us/ask_data.htm) in the Tableau User Help.

![Search field for adding fields or filters to a visualization.](/tableau/current/en-us/online/en-us/Img/ask_data_adjust_textbox.png)

For data managers and site administrators:

- Words like "year" and "date" are reserved for analytical functions and should be avoided in field names.
- The ability to add synonyms for field names is now limited to data source owners and Tableau administrators, providing a more consistent experience for users.
- A Usage Analytics dashboard reveals the most popular queries, top users, and other helpful information.
    
    ![A dashboard presents Ask Data usage analytics, such as unique users, user queries, suggested results, usage over time, top users, and top fields.](/tableau/current/en-us/online/en-us/Img/ask_data_usage_viz.png)

For more information, see [Optimize Data for Ask Data](https://help.tableau.com/current/pro/desktop/en-us/ask_data_optimize.htm) in the Tableau User Help.

### Home page and navigation improvements

For users and administrators, new navigation changes and pages make it easier to get started and locate relevant content:

- Use the new Home page to access recent views, find favorite content, and see what's popular on the site. The welcome banner and actions are tailored by site role to help users get started.

![Home page content overview](/tableau/current/en-us/online/en-us/Img/home_overview.png)

- Dedicated Favorites and Recents pages give users access to all of their most-important content. Use the sort and filter options on the right side of each page to find relevant content.
- New left navigation panel lets users quickly jump between important pages on the site, including the Explore page, where they can see all site content in one place. The panel is responsive to screen sizes and can be collapsed.

![Navigation panel collapsing](/tableau/current/en-us/online/en-us/Img/Site_menu.gif)

- When users are viewing or creating a visualization, the left navigation panel disappears to make more room for analysis. The compact header makes it easy to navigate through project hierarchy, search the site, and access favorites as needed.

To learn more, see [Tour Your Tableau Site](https://help.tableau.com/current/pro/desktop/en-us/navigating.htm) in the Tableau User Help.

### Alert side panel

When users select Alerts in any view, a new panel shows alerts that already exist for the viz. To create an alert that is visible for others, select Make visible to others when creating the alert. Alerts created prior to 2019.2 are not visible to others, but can be updated to be. To learn more, see [Send Data-Driven Alerts from Tableau Cloud or Tableau Server](https://help.tableau.com/current/pro/desktop/en-us/data_alerts.htm) in the Tableau User Help.

### Custom views supported for Viewer role

Previously, creating custom views required a Creator or Explorer license, but now Viewers can create them too. For more information, see [Use Custom Views](https://help.tableau.com/current/pro/desktop/en-us/customview.htm) in the Tableau User Help.

### Set a default site start page

Administrators can set a default start page for everyone on a site. When a site user signs into Tableau Cloud, they will land on the start page set by an administrator. For more information, see [Set the Default Start Page for All Users](https://help.tableau.com/current/online/en-us/maintenance_startpg.htm).

### Web authoring improvements

- Add a stored procedure with parameters when creating a data source.
- See the status bar in web authoring to find information about your view, including selected marks compared to total marks, rows and columns, and aggregations. For more information on the status bar, see [Status Bar Information](https://help.tableau.com/current/pro/desktop/en-us/environment_workspace.htm#StatusBar) in the Tableau User Help.
- Change aggregation of a field using the drop field menu. Right-click+drag (on macOS, left-click+Option+drag) a field on any card or shelf and select an aggregation type. This drops the field onto the card or shelf with the aggregation selected.
- Create, edit, and remove parameters.

Added in February 2019

### Improved content browsing

You have a new way to browse shared content. When you open a project, you will be able to see all the content that project contains—workbooks, views, data sources, flows, and nested projects—in a single grid or list. Locating content is easier, because you no longer need to navigate separate pages for different content types. For more information, see [Tour Your Tableau Site](https://help.tableau.com/current/pro/desktop/en-us/navigating.htm).

![Project showing a mixture of content types](/tableau/current/en-us/online/en-us/Img/mycontent_project.png)

### Ask Data to automatically create a viz

Ask Data introduces an entirely new way to interact with your data, letting you type a question and instantly get a response right in Tableau. Answers come in the form of automatic data visualizations, with no need to manually drag-and-drop fields or understand the nuances of your data’s structure.

Ask Data lets you ask sophisticated questions naturally, with support for key analytical concepts like time series and spatial analysis, and an understanding of conversational phrases like “last year”, “earliest”, and “most popular”.

Ask Data is available for all user roles with direct access to data sources: Creators, Explorers, and Interactors.

For more information, see [Automatically Build Views with Ask Data](https://help.tableau.com/current/pro/desktop/en-us/ask_data.htm) in Tableau User Help.

![A treemap of total price of wine by country and by variety.](/tableau/current/en-us/online/en-us/Img/ask_data_intro.png)

### Vector tile background maps

Maps created on or published to Tableau Cloud or Tableau Public now use vector tiles for quicker geographic data exploring. Maps now appear sharper and smoother when you pan and zoom, and labels and icons dynamically resize or reshape to fit your view. The new vector tile maps replace the underlying technology that powers Tableau background maps for a smoother and crisper experience. The background cartography for Tableau maps has also been updated.

![Zoom in on a map.](/tableau/current/en-us/online/en-us/Img/MapZoom.gif)

### New cloud connectors for web authoring

Use the Box, Dropbox, Google Drive, Google BigQuery, and OneDrive connectors to connect Tableau Cloud or Tableau Server to your data. For more information, see [Creators: Connect to Data on the Web](https://help.tableau.com/current/online/en-us/creator_connect.htm).

### Project card images

Project card images will no longer appear on the project card unless they are added as the last item in the project description and encapsulated with **!** (exclamation marks). For more information, see [Add a Project Image](https://help.tableau.com/current/online/en-us/custom_projectimage.htm).

### Suspended subscription notifications

When you subscribe to a view or a workbook, you receive an email snapshot of that content at regular intervals. Now, you'll receive an email notification if something caused your subscription to fail, with links to resume or delete the failing alert. For more information, see [Create a Subscription to a View or Workbook](https://help.tableau.com/current/online/en-us/subscribe_user.htm).

### See new demographic data in Tableau Cloud and Tableau Public

Tableau Cloud and Tableau Public have a new, different source of demographic data than Tableau Desktop. If your map uses a demographic data layer in Tableau Desktop, you may notice some slight differences when that map is published to Tableau Cloud or Tableau Public, including the time period and value breaks in a legend. In addition, maps that use the “Block Group” Data Layer option in Tableau Desktop will be automatically updated to “Census Tract” when published to Tableau Cloud or Tableau Public. Six demographic data layers that appear in Tableau Desktop will be absent when maps are published to Tableau Cloud or Tableau Public:

- Population growth projections
- Household growth projections
- Housing units growth projections
- Effective Buying Income (median)
- Year structure built (median)
- Length of Residence (average in years)

Publishing maps from Tableau Desktop to Tableau Server will not result in any discrepancies.

### Filter improvements

Use Ctrl-click (control-click on a Mac) to select multiple values in a multi-value filter in the view. The selected values can be non-contiguous and are indicated with a gray highlight. When the values are selected, you can then click any one of their check boxes to clear or choose the values at the same time.

### Web authoring enhancements

- New cloud connectors for web authoring: Use the Box, Dropbox, Google Drive, Google BigQuery, and OneDrive connectors to connect Tableau Cloud or Tableau Server to your data.
- Data improvements: Authors connecting to a new data source in Tableau Cloud or Tableau Server can now Run Initial SQL, connect to a custom SQL query, and add a join calculation to resolve mismatches between fields in a join.
- To better distinguish between dashboard items, you can now rename them using the Item hierarchy area of the Layout pane or the drop-down menu for each object on the canvas.
- After publishing to the web, click Preview device layouts in the browser to see how your designs look on desktop computers, tablets, and phones.

For related information on new features, also see [What's New](https://help.tableau.com/current/pro/desktop/en-us/whatsnew_desktop.htm) in Tableau Desktop and Web Authoring Help.

### Review and monitor Tableau Bridge extract refresh tasks using admin views

Review and monitor extract refresh tasks performed by Tableau Bridge using admin views. For more information, see [Bridge Extracts](https://help.tableau.com/current/online/en-us/adminview_bridge_extract.htm).

### Configure a timeout limit for extract refreshes in Tableau Bridge

To ensure that long running refresh tasks don't prevent other extracts from refreshing, you can enforce a timeout limit for refresh tasks performed by a Tableau Bridge client. For more information, see [Change the Bridge Client Settings](https://help.tableau.com/current/online/en-us/to_sync_change_computer_site.htm#timeout).

### Find the Tableau Bridge client version number on Tableau Cloud

As a site admin, you can check Tableau Cloud for the version numbers of the Tableau Bridge clients associated with your site.

![Client Status table with the Version column highlighted. ](/tableau/current/en-us/online/en-us/Img/to_sync_admin_client_version.png)

**Note:** If the version number for a client is missing, log on to the computer where the client is installed and sign in to Tableau Cloud from the client. If the version number doesn't display after that, consider upgrading to the latest client.

### Help Design

Updates have been made to help you navigate our content, including a new right-hand menu to quickly scan and select different topics on a page.

Added in October 2018

### Web authoring enhancements

- Build density maps and charts. Use the density mark to create maps and charts that can help you identify "hot spots" in your data.
- Add image objects to your dashboards. Easily adjust your image, add a target URL, and add alt-text to improve the accessibility of your dashboard.
- Add navigation buttons to dashboards. Buttons can help users navigate to another dashboard, a sheet, or a story. Optionally customize the button with an image of your own, or add guiding tooltip text.
- Make worksheets transparent by setting the worksheet background color to None.
- Select Duplicate as Crosstab to insert a new worksheet into your workbook and populate the sheet with a cross-tab view of the data from the original worksheet.
- Create, move, and resize point, mark, and area annotations.

For related information on new features, also see [What's New](https://help.tableau.com/current/pro/desktop/en-us/whatsnew_desktop.htm) in Tableau Desktop and Web Authoring Help.

### Product help search, navigation, and layout improvements

Search results within the product help have been expanded to include results for all Tableau products and help articles. Help layout and navigation, such as table of contents placement and breadcrumbs, have been updated to create a more consistent cross-product help experience.

### Secure extract data at the row level

Secure your extract data at the row level using existing approaches for implementing row-level security in Tableau. For more information, see [Restrict Access at the Data Row Level](https://help.tableau.com/current/pro/desktop/en-us/help.htm#publish_userfilters.htm) in the Tableau User Help.

Added in July 2018

Tableau Cloud migrated to Linux servers. For more information, see [Tableau Cloud Pod Migrations](https://www.tableau.com/support/online-upgrade#tpVxeRf3YBvOXQLW.99) on the Tableau website.

### Changes to Tableau Help

Search results within the product help have been expanded to include results for all Tableau products and help articles. Help layout and navigation, such as table of contents placement and breadcrumbs, have been updated to create a more consistent cross-product help experience.

### Install Tableau Bridge separately from Tableau Desktop

Beginning with the 2018.2 release, you can install Tableau Bridge separately from Tableau Desktop. For more information about Tableau Bridge requirements, compatibility with previous version of Tableau Desktop, and Tableau Bridge client installation, see [Install Tableau Bridge](https://help.tableau.com/current/online/en-us/to_bridge_install.htm).

### No auto-restart for Tableau Bridge

The standalone Tableau Bridge client does not use an auto-restart interval to restart itself automatically. For more information about the auto-restart interval required by previous versions of Tableau Bridge, see [Tableau Bridge Frequently Asked Questions](https://kb.tableau.com/articles/HowTo/tableau-online-sync-client-frequently-asked-questions) in the Tableau Knowledge Base.

**Note:** If you upgrade from Tableau Bridge 2018.1 and earlier to Tableau Bridge 2018.2, the auto-restart interval that remains in the configuration file is ignored.

### Font support in Tableau Cloud

Tableau Cloud includes the following "web safe" fonts: Arial, Courier New, Georgia, Tableau, Times New Roman, Trebuchet MS, and Verdana.

If a visualization uses a font that is not available on Tableau Cloud, Tableau Cloud displays the visualization using a default system font instead. For more information, see [Fonts Not Displaying as Expected After Publishing](http://kb.tableau.com/articles/Issue/fonts-not-displaying-as-expected-after-publishing-to-public) knowledge base article on the Tableau website.

### Validate live connections in Tableau Bridge using Application mode

You can now quickly validate live connections in Tableau Bridge using Application mode. This means you can also choose to run live queries only when you are logged on to Windows if the site administrator has enabled the option. For more information, see [How Tableau Bridge Works](https://help.tableau.com/current/online/en-us/to_sync_local_data.htm#how-sync-works).

### Manage dashboard extensions in Tableau Cloud

Dashboard extensions are web applications that provide users new ways to interact with data from other applications directly in Tableau. You can control the dashboard extensions that you allow to run in Tableau and can manage the extension's access to data. To learn more about controlling extensions, see [Manage Dashboard and Viz Extensions in Tableau Cloud](https://help.tableau.com/current/online/en-us/dashboard_extensions_server.htm).

### Include colleagues on data conversations with @mentions

To engage people in a conversation about compelling data you find in a view, @mention them in comments. As you begin to type a name, matching people with Tableau accounts at your organization appear in a list you can choose from. For more information, see [Comment on Views](https://help.tableau.com/current/pro/desktop/en-us/help.htm#comment.htm?) in Tableau User Help.

![Field for adding the name of an individual to mention in a comment.](/tableau/current/en-us/online/en-us/Img/comment_mention.png)

Site administrators can disable @mentions in the General section of site settings.

### Web authoring enhancements

- Enhance dashboard functionality by connecting to external applications with dashboard extensions. See [Use Dashboard Extensions](https://help.tableau.com/current/pro/desktop/en-us/dashboard_extensions.htm) in Tableau User Help.
- Align dashboard items with a visual grid. See [Size and Lay Out Your Dashboard](https://help.tableau.com/current/pro/desktop/en-us/dashboards_organize_floatingandtiled.htm#Grid) in Tableau User Help.

- Use keyboard shortcuts to quickly create and edit views on the web. See [Keyboard Shortcuts](https://help.tableau.com/current/pro/desktop/en-us/shortcut.htm#Shortcuts_webauth) in Tableau User Help.
- Create multi-connection data sources and join data from different databases (cross-database joins). See [Join Your Data](https://help.tableau.com/current/pro/desktop/en-us/joining_tables.htm) in Tableau User Help.
    
    ![A list of connections and a diagram that shows how the Orders data source is connected to a data source with sales data.](/tableau/current/en-us/online/en-us/Img/online_crossjoin.png)
- Union data from the same data connection on the web. See [Union Your Data](https://help.tableau.com/current/pro/desktop/en-us/union.htm) in Tableau User Help.
- When working with file-based data sources, you can pivot data from crosstab format into columnar format. See [Pivot Data from Columns to Rows](https://help.tableau.com/current/pro/desktop/en-us/pivot.htm) in Tableau User Help.
- Copy selected values in your data grid by pressing Ctrl+C (Windows) or (Command+C) (macOS). Alternatively, to copy selected values in the metadata grid, right-click, and select Copy.
- Find fields in the Data pane using schema search.
    
    ![Search functionality on the data pane.](/tableau/current/en-us/online/en-us/Img/search_schema_web.png)
- Better control over sorting. Use nested sort to sort dimension values within the context of each pane. You no longer need to create calculated fields or combine dimensions. For more information, see [Sort Data in a Visualization](https://help.tableau.com/current/pro/desktop/en-us/help.htm#sortgroup_sorting_computed_howto.htm#nested) in Tableau User Help.
    
    Also, you can now access the Sort dialog box by right-clicking a dimension field on the Rows or Columns shelves in a view.
- If you've changed a view (for example, by adjusting filters), you can now create data alerts without first saving a custom view.
- You now have two ways to open the Edit Axis dialog box. Hover near the top of the axis (vertical axis) or to the right (horizontal axis) and click the drop-down arrow that appears. Or, double-click the axis.
    
    ![Cursor hovering over the downward pointing arrow icon on a scatter plot's axis.](/tableau/current/en-us/online/en-us/Img/editaxis_web_arrow1.png) ![Downward pointing arrow icon expanded to show the Edit Axis option.](/tableau/current/en-us/online/en-us/Img/editaxis_web_arrow.png)
- When you select Logarithmic scale for an axis, you now have the option to specify Symmetric to display data that contains 0 or negative values on a log scale axis. For details, see [Edit Axes](https://help.tableau.com/current/pro/desktop/en-us/help.htm#formatting_editaxes.htm#Scale) in Tableau User Help.
    
    ![A scatter plot illustrating the correlation between sales and profit, accompanied by the Edit Axis dialog in which the Scale options are highlighted.](/tableau/current/en-us/online/en-us/Img/editaxis_symlog.png)
- Create and delete annotations by right-clicking the view (in a worksheet or dashboard), and then selecting point or mark annotation. Right-click the annotation again to edit or remove the annotation.
    
    ![A map with marks and points displays with the options to annotate mark or annotate point.](/tableau/current/en-us/online/en-us/Img/annotate_web1.png) ![An annotated icon on a map is highlighted with the option to delete or edit the annotation.](/tableau/current/en-us/online/en-us/Img/annotate_web.png)

### Materialize calculations in extracts already published to Tableau Cloud

If you need to retroactively materialize calculations in extracts that have already been published to Tableau Cloud, you can use tabcmd to refresh the published extract with the `--addcalculations` option. For more information about materializing calculations in extracts, see [Materialize Calculations in Your Extracts](https://help.tableau.com/current/pro/desktop/en-us/help.htm#extracting_optimize.htm#materialize_on_server) in the Tableau User Help. For more information about the tabcmd option, see [refreshextracts workbook-name or datasource-name](https://help.tableau.com/current/online/en-us/tabcmd_cmd.htm#id4cdb3410-1c41-4dad-b1d2-306542ac9b32).

Added in April 2018

### New user-based term licenses are now available

Tableau now offers different types of user-based term licenses that grant a range of web authoring and other capabilities at various price points. This gives organizations more flexibility to fit licenses to the data analysis and visualization needs of different users. To learn more, see [User-based licenses](https://help.tableau.com/current/server/en-us/license_server_overview.htm#user-based), or to see the capabilities of each license, see [Tableau Pricing](https://www.tableau.com/pricing).

### Quickly analyze cloud-based data with Dashboard Starters

Dashboard Starters help you quickly author and analyze data from cloud-based systems like Salesforce, ServiceNow, Oracle Eloqua, and Marketo. Simply create a new workbook and choose from several beautiful, informative designs that are tailor-made for key business metrics. For more information, see [Use Accelerators to Quickly Visualize Data](https://help.tableau.com/current/online/en-us/accelerators.htm)

### Configure additional Tableau Bridge clients to load balance live connections

Site administrators can configure additional Tableau Bridge clients on different computers to load balance live queries. For more information, see [Allow Publishers to Maintain Live Connections to On-Premises Data](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm#set-up-more-clients).

### Cancel a scheduled extract refresh that's in progress using Tableau Bridge

There may be situations where you need to cancel an in-progress extract refresh. You can cancel an in-progress extract refresh if you have configured the extract to refresh on a schedule using Tableau Bridge. For more information, see [Create a Schedule for a Tableau Bridge Data Source](https://help.tableau.com/current/online/en-us/to_sync_schedule.htm#cancel).

![A Tableau Bridge window with options for site, orders, and mode.](/tableau/current/en-us/online/en-us/Img/bridge_cancelrefresh.png)

### Connect to data on the web

With a Creator user license, you can connect to data directly in your browser. Upload Excel or text-based data sources, connect to data housed in a cloud database or on a server in your enterprise, or connect to published data saved to your site. For more information, see [Creators: Connect to data on the web](https://help.tableau.com/current/pro/desktop/en-us/help.htm#creator_connect.htm).

### Prepare your data on the web

With a Creator user license, use the Data Sources tab to prepare your data for analysis. Create joins, add new data sources, clean your data using the Data Interpreter, and more. For more information, see [Creators: Prepare Data on the Web](https://help.tableau.com/current/pro/desktop/en-us/help.htm#creator_data_prep.htm).

### Add an accessible toolbar to an embedded view

Authors can enable an accessible toolbar so that all users can add comments, download the view, or share it with others. For more information, see [Publish and embed the view](https://help.tableau.com/current/pro/desktop/en-us/accessibility_create_view.htm#Publish) in [Author Views for Accessibility](https://help.tableau.com/current/pro/desktop/en-us/accessibility_create_view.htm).

### Download your workbook in an earlier version of Tableau

![Download icon with option to choose a format to download.](/tableau/current/en-us/online/en-us/Img/export1_92.png)

You may need to download your workbook to a different version of Tableau, for example, if the workbook needs to be opened in an earlier version of Tableau Desktop. You have the option of downloading your workbook in its current version, or downgrading it to an earlier version. For more information about version compatibility, see [Make Workbooks Compatible Between Versions](https://help.tableau.com/current/pro/desktop/en-us/publish_version_compatibility.htm).

### Web Authoring Enhancements

- When editing a view on the web, you can resize the width of row headers and the height of column headers.
    
    ![Tableau Cloud resize header icon resizing the header left to right.](/tableau/current/en-us/online/en-us/Img/online_resizeheader2.png)   ![Tableau Cloud resize header icon resizing the header up and down.](/tableau/current/en-us/online/en-us/Img/online_resizeheader1.png)
- Show Me is now available for dashboards.
- Double-click an annotation to edit its text.
- Hide or show a Viz in Tooltip worksheet. In the target worksheet that is the Viz in Tooltip, click Hide. To show the Viz in Tooltip worksheet again, in the source worksheet, click Unhide All Sheets.
- Filter hierarchical data in views by using the All Values in Hierarchy filter option.
- Change the Line mark type to a step line or a jump line by clicking the Path property in the Marks card.
- Double-click an axis to edit axis settings.

Added in February 2018

### Streamline discussion threads by deleting comments

If a comment is unnecessary or inaccurate, you can quickly delete it. Just click the X in the upper-right corner. For more information, see [Comment on Views](https://help.tableau.com/current/pro/desktop/en-us/help.htm#comment.htm) in Tableau User Help.

Added in January 2018

Tableau Cloud servers were upgraded to version 10.5.

### Recommended data sources

Recommended data sources show Tableau Desktop users relevant data sources published to Tableau Server and Tableau Cloud. These recommendations are based on published data sources used by other users in your organization with similar usage behavior as the current user.

To keep the recommendations accurate and up to date, the server checks for the following each day:

- New content - for example, new or updated data sources.
- New usage information - for example, Laura Rodriquez used the Food Catering data source and Henry Wilson used the Monthly Sales data source.

For information on recommended data sources, see [Use Certified and Recommended Data Sources and Tables](https://help.tableau.com/current/pro/desktop/en-us/help.htm#datasource_recommended.htm) in Tableau User Help.

### Nested projects

You can now create project hierarchies when you want to segment content into sub-sections within a larger area. For example, you might create a project for each department. In each of those top-level projects, you can separate content based on how the audience uses it, such as connecting to certified data versus in-progress collaboration. For more information, see the following articles:

- [Use Projects to Manage Content Access](https://help.tableau.com/current/online/en-us/projects.htm)
- **Navigate projects** in the article [Navigate Tableau on the Web](https://help.tableau.com/current/pro/desktop/en-us/help.htm#navigating.htm "Opens article in a separate browser tab")

### Extracts use the new .hyper format

When you create an extract, it uses the new .hyper format. Extracts in this new format take advantage of the improved data engine, which supports the same analytical and query performance as the data engine before it, but for even larger extracts. Similarly, when you perform an extract task on a .tde extract, the extract is upgraded to a .hyper extract. For more information, see [Extract Upgrade to .hyper Format](https://help.tableau.com/current/online/en-us/extracting_upgrade.htm).

### Changes to the way values are computed

To improve data source efficiency and scalability, and produce results that are consistent with commercial databases, values in your data source can be computed differently in version 10.5. In some cases, these changes can cause differences with the values and marks in your view between version 10.4 (and earlier) and version 10.5 (and later). This applies to extract data sources, and can apply to multi-connection data sources, data sources that use live connections to file-based data, data sources that connect to Google Sheets data, cloud-based data sources, extract-only data sources, and WDC data sources. For more information, see [Changes to values and marks in the view](https://help.tableau.com/current/pro/desktop/en-us/help.htm#extracting_data.htm#semantics) in the Tableau User Help.

### Desktop operating system requirements (64-bit replaces 32-bit)

Starting with version 10.5, Tableau Desktop, Tableau Reader, and Tableau Public (desktop) run only on 64-bit operating systems. Version 10.4 is the last version of Tableau Desktop, Tableau Reader, and Tableau Public to support 32-bit Windows operating systems.

### New in Web Authoring

- Add text objects to dashboards and edit them.
- Edit worksheet and dashboard titles. Double-click the title to open the Edit Title dialog box.
- Edit trend lines and view a description of the trend model. To view the trend model, hover over any part of the trend line. To edit a trend line on the web, click a trend line and hold the cursor in place, and then click the Edit menu.
- Trend lines now include a Power option.
- Create hierarchies by dragging one dimension onto another in the Data pane.
- Set the default color property for a field.
- For quantitative color legends, advanced settings are available (dates not included).
- Edit axes on the web. To open the Edit Axis dialog box on the web, double-click an axis in the view. Options available from the Edit Axis dialog box include **Synchronize dual axes**, clearing the axis range (**Reset**), and editing tick marks. You can also enable or disable **Dual axis** in a field context menu (right-click a measure field on Rows or Columns shelf).

### Filtered search hidden by default

Filtered search options are now located on the right side of pages, and are hidden by default. The toggle is a dark icon (![Filter type slider icon.](/tableau/current/en-us/online/en-us/Img/qs_content_filters_icon01.png)) when the Filters pane is open and a light icon (![Filter type slider icon.](/tableau/current/en-us/online/en-us/Img/qs_content_filters_icon02.png)) when the Filters pane is closed. For details on searching, see [Search Content](https://help.tableau.com/current/pro/desktop/en-us/help.htm#search.htm).

To use filtered search, click ![Filter type slider icon.](/tableau/current/en-us/online/en-us/Img/qs_content_filters_icon02.png).

![Toggle filters to show search box.](/tableau/current/en-us/online/en-us/Img/filtered_search_toggle.gif)

Added in 2017

## Added in September 2017

Tableau Cloud servers were upgraded to version 10.4.

### Data-driven alerts

When data reaches important thresholds for your business, data-driven alerts automatically send email notifications to key people users specify. For information on how to create and manage these alerts, see [Send Data-Driven Alerts](https://help.tableau.com/current/pro/desktop/en-us/help.htm#data_alerts.htm) in Tableau User Help.

### Data source certification

Certification offers a way to promote data sources through curation. Site administrators and project leaders can certify data sources that meet your organization’s security and compliance standards, or any other standards you define. For more information, see [User Certification to Help Users Find Trusted Data](https://help.tableau.com/current/online/en-us/datasource_certified.htm).

### Tableau Bridge support for live connections

Live query functionality in Tableau Bridge can now be enabled by site administrators without requesting access from Tableau. Use Tableau Bridge to maintain live connections to on-premises relational data, and to perform scheduled extract refreshes. For more information, see [Use Tableau Bridge to Expand Data Freshness Options](https://help.tableau.com/current/online/en-us/to_sync_local_data.htm).

### Enhanced commenting on views

Commenting has been completely redesigned to inspire conversations about data discoveries. The new Comments pane appears to the right of views, rather than at the bottom, so you can see the discussion and the data at the same time. Profile images automatically appear too, helping you quickly identify other users. To share filtered views with them, add interactive snapshots along with your comments to highlight the data you're describing.

Any comments you add in a desktop browser also appear in Tableau Mobile, and vice versa, so you can easily communicate with colleagues on the go. Comments remain with a view even if you revise the containing workbook (as long as the view name remains the same). For more information, see [Comment on Views](https://help.tableau.com/current/pro/desktop/en-us/help.htm#comment.htm).

### Learn who has seen a view

If you own a view, you can quickly find out who at your organization has seen it. At the top of a main site page, click Views. Then hover over the specific view you're interested in, and select Who Has Seen This View? from the menu at upper-right.

### WCAG-conformant drop-down filters in embedded views

Single Value (drop-down) and Multiple Values (drop-down) filters are now WCAG-conformant when accessed in embedded views. For more information, see [Build Data Views for Accessibility](https://help.tableau.com/current/pro/desktop/en-us/help.htm#accessibility_overview.htm) and [Author Views for Accessibility](https://help.tableau.com/current/pro/desktop/en-us/help.htm#accessibility_create_view.htm).

### New to Web Authoring

#### Precise dashboard spacing, with border and background color controls

If you previously used blank objects to refine dashboard layouts, you'll really appreciate the new spacing controls. Padding lets you precisely position items on dashboard, while borders and background colors let you visually highlight them. For more details, see [Add padding, borders, and background colors around items](https://help.tableau.com/current/pro/desktop/en-us/help.htm#dashboards_organize_floatingandtiled.htm).

#### Turn on the View Toolbar on the web

In prior releases, when authoring on the web, you could only see and use the View Toolbar when working with map views. Now you can turn on the View Toolbar for any view or dashboard in your workbook in web authoring. From the top menu, select Worksheet > Show View Toolbar and select an option.

#### Edit groups

Starting with Tableau version 10.4, you can edit groups. To edit a group, in the Data pane, right-click a group field and select Edit Group. In the Edit Group dialog box that opens, you can add or remove members from an existing group, as well as create new groups in the group field. You can also choose to Include an Other group. For more information, see [Group Your Data](https://help.tableau.com/current/pro/desktop/en-us/help.htm#sortgroup_groups_creating.htm).

#### Create aliases

Starting with Tableau version 10.4, you can create aliases for members in a dimension so that their labels appear differently in the view. To create aliases for a field, in the **Data** pane, right-click a dimension and select Aliases. In the Edit Aliases dialog box, under **Value (Alias)**, select a member and enter a new name. For more information, see [Create Aliases to Rename Members in the View](https://help.tableau.com/current/pro/desktop/en-us/datafields_fieldproperties_aliases_ex1editing.htm).

#### Format lines

When you are authoring on the web, you can quickly change all the lines in your workbook. Select Format > Workbook, then expand the Lines section on the Format Workbook and make your selections. For more information, see [Format at the Workbook Level](https://help.tableau.com/current/pro/desktop/en-us/help.htm#formatting_workbook.htm).

## Added in July 2017

### User-specific time zones for subscription schedules

Subscription schedules were previously limited to one time zone, but now users can choose any time zone. At the top of the browser window, click your name, and select **My Account Settings**. Then, under **Subscription time zone**, select the time zone for schedules you create.

## Added in June 2017

### Default task priority for all extract refreshes

To ensure fair distribution of processing for all Tableau Cloud customers, we're removing the ability for site administrators to set task priority for scheduled extract refreshes. All previously set priorities will return to the default value.

## Added in May 2017

Tableau Cloud servers were upgraded to version 10.3.

### Tableau Cloud sync client evolves into Tableau Bridge

**Limited release, by request.** The Tableau Online sync client has gained some new functionality and a new name to go with it. Use Tableau Bridge to maintain live connections to on-premises relational data. Bridge also takes on all of the functionality that was provided in the sync client for scheduling extract refreshes. Your existing schedules will continue to run as previously defined in the sync client. 

Live query functionality is currently available to site administrators by request only. For more information, see [Use Tableau Bridge to Expand Data Freshness Options](https://help.tableau.com/current/online/en-us/to_sync_local_data.htm).

### Encrypted SAML assertions from Identity Providers

Tableau Cloud now supports encrypted SAML assertions from Identity Providers. To learn more about configuring SAML single-sign-on, see [Enable SAML Authentication on a Site](https://help.tableau.com/current/online/en-us/saml_config_site.htm).

### Site access for support users

Tableau Cloud administrators can allow approved Tableau support technicians to access their Tableau Cloud site to help troubleshoot a customer support case. To learn more, see [Enable Support Access](https://help.tableau.com/current/online/en-us/enable_support_access.htm).

### Help Redesign

Starting with version 10.3, Tableau Desktop Help is now known as Tableau Help. Tableau Help contains all help topics related to analyzing and consuming data in Tableau Desktop, Tableau Server, and Tableau Cloud. This help is for people who create workbooks or data sources and publish them, and for people who want to see, interact with, and share views in Tableau.

We welcome your feedback on this change, as well as any feedback or ideas you might have on how to make our content better. Please use the feedback bar on the top of any page ("Was this page helpful?") to open the comment field and submit your feedback.

[Using Tableau on the Web](https://help.tableau.com/current/pro/desktop/en-us/help.htm#web_author_home.htm) provides links to the topics that used to be located in Tableau Server and Tableau Cloud help.

### New to Web Authoring

Web authoring topics for Tableau Server and Tableau Cloud are now located in [Tableau Help](https://help.tableau.com/current/pro/desktop/en-us/help.htm), starting with version 10.3.

#### Save data source

You now have the option to save a data source that is embedded with a published workbook, as a separate, published data source on Tableau Server and Tableau Cloud that other users can connect to. When you save the data source, you can choose to update the workbook to connect to the newly saved data source.

![A dropdown menu with options to refresh, close, save, and view the current dimension.](/tableau/current/en-us/online/en-us/Img/datasource_saveonweb1.png) ![A dialog box asking if you want to save the data source "Sales Target" for shared use on the server.](/tableau/current/en-us/online/en-us/Img/datasource_saveonweb2.png)

#### Edit quantitative color legends

You can now edit the color palette for continuous color legends in web authoring. You can open the Edit Colors dialog box from the Marks card or by clicking the drop-down arrow on the legend.

<table>
                                <tbody>
                                    <tr>
                                        <td><b>Marks card:</b>
                                        </td>
                                        <td><b>Legend:</b>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <img src="https://help.tableau.com/current/online/en-us/Img/editquantiativecolors_markscard.png" alt="Edit Colors button highlighted on the Marks card and the Edit Colors dialog box that opens when the button is clicked.">
                                        </td>
                                        <td>
                                            <img src="https://help.tableau.com/current/online/en-us/Img/editquantiativecolors_legend.png" alt="Edit Colors dialog box with options for customizing colors in a profit chart, with a snapshot of the chart legend showing the downward pointing arrow menu that opens the dialog box.">
                                        </td>
                                    </tr>
                                </tbody>
                            </table>

You can also set a custom color for the start and end colors by entering the Hex value.

![Edit Colors dialog box with options for customizing colors in a profit chart.](/tableau/current/en-us/online/en-us/Img/editquantiativecolors_hex.png)

#### Edit colors on separated legends

When you create separate color legends for measures in your view, you are no longer restricted to using only the default color palette or the color palette assigned to each color legend when the view was published from Tableau Desktop.

In web authoring mode, you can now select different color palettes for each legend. Click the drop-down arrow on the legend to open the Edit Colors dialog box and then select the color palette. You can also set custom start and end colors using Hex values.

![Legend context menu expanded to show options for editing the legend's color palette.](/tableau/current/en-us/online/en-us/Img/LPM_separatecolor.png)

#### Customize how people interact with your map

In web authoring mode, you can now customize how your audience interacts with your map view in the following ways using the Map Options dialog box:

- Show a map scale
- Hide map search
- Hide the view toolbar
- Turn off pan and zoom

For more information, see [Customize How People Interact with your Map](https://help.tableau.com/current/pro/desktop/en-us/help.htm#maps_customize_interaction.htm).

#### Format numbers on the web

You can now specify basic number formatting for measures in the view on Tableau Server and Tableau Cloud. For more information, see Format Numbers and Null Values on Tableau Server or Tableau Cloud.

![A dropdown menu with options for formatting numbers as automatic, standard number, custom number, standard currency, custom currency, percentage, scientific, or custom.](/tableau/current/en-us/online/en-us/Img/format_numbers_web2.png)

#### Create stories

In web authoring, you can now create a story to tell a data narrative, provide context, demonstrate how decisions relate to outcomes, or to simply make a compelling case. See [Create a Story](https://help.tableau.com/current/pro/desktop/en-us/help.htm#story_create.htm) for details.

![A Story on Tableau Cloud.](/tableau/current/en-us/online/en-us/Img/story_web.png)

#### Create and edit bins

Create bins from continuous measures and edit them in Tableau Server and Tableau Cloud, similar to how you do it in Tableau Desktop. For details, see [Create Bins from a Continuous Measure](https://help.tableau.com/current/pro/desktop/en-us/help.htm#calculations_bins.htm).

#### Drag fields to Show Me in the view

Select and drag dimensions and measures of interest to the view area. A "Show Me" view is automatically created. You can then click other Show Me options to try different view types.

![Drag fields onto a view to see the Show Me box.](/tableau/current/en-us/online/en-us/Img/showme_drag_web.gif)

#### Drill up and down a continuous hierarchy in the view

In a view with a continuous hierarchy, hover near the headers on a continuous axis to display the + and - controls. Click to drill down or up.

![Drill up and down on the web.](/tableau/current/en-us/online/en-us/Img/drillupdown_web1.gif)

## Added in March 2017

### Google authentication

Google authentication gives you the convenience of using your Google ID and password with Tableau Cloud, thus reducing the number of sign-in prompts when accessing Tableau Cloud. Your site administrator can manage these credentials in a central location so that you no longer need to reset multiple passwords. For more information about Google authentication, see [Authentication](https://help.tableau.com/current/online/en-us/security_auth.htm).

### Custom schedules for subscriptions

Subscription schedules used to be limited to a set of standard options, but now you can receive emails on whatever schedule works best for you. To learn more, see [Subscribe to Views](https://help.tableau.com/current/pro/desktop/en-us/help.htm#subscribe_user.htm).

![A form for data subscription, offering various options for subscription frequency.](/tableau/current/en-us/online/en-us/Img/self_subscribe_whatsnew.png)

## Added in February 2017

Tableau Cloud servers were upgraded to version 10.2.

The following items in [What’s New in Tableau Server](https://help.tableau.com/current/server/en-us/whatsnew_server.htm) also apply to Tableau Cloud.

- Support for accessibility compliance
    
    The functionality referred to in this item is for Tableau Desktop authors who want to create accessible views that they publish to Tableau Cloud or Tableau Server.
- Web authoring enhancements

Added in 2016

## Added in November 2016

Tableau Cloud servers were upgraded to version 10.1.

### Web authoring enhancements

- Show or hide headers in a view.
- View read-only device layouts for dashboards.

### Full-screen views

To expand a view, click Full Screen at the far right of the toolbar. To return to the view to its previous size, press Esc.

![Option to extend your window to fill your screen.](/tableau/current/en-us/online/en-us/Img/full_screen.png)

### Send subscriptions for high-priority alerts

If you’ve configured a view to contain data only when high-priority information exists, select the new subscription option, Don’t send if view is empty. For more information, see [Subscribe to Views](https://help.tableau.com/current/pro/desktop/en-us/help.htm#subscribe_user.htm) and [Manage Your Subscription Settings](https://help.tableau.com/current/pro/desktop/en-us/help.htm#useracct.htm).

### New location for downloading tabcmd

The tabcmd installer is now available from the [Tableau Server Releases](https://www.tableau.com/support/releases/server) page on the Tableau website. In this location, you can always find the latest version of tabcmd.

The tabcmd download is on the release notes, under the version number.

The link from the Tableau Cloud Help has changed, too. If you bookmark this link, you can update it at [Install tabcmd](https://help.tableau.com/current/online/en-us/tabcmd.htm#tabcmd-install).