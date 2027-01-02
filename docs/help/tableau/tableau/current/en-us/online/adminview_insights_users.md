---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ac4d70cde01d3ec7b0921c1df08810a5efb79f44396b2c9de4edc95188de21f
title: TS Users Data Source
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/adminview_insights_users.md
canonical_url: https://help.tableau.com/current/online/en-us/adminview_insights_users.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c242e94c04f61733e8e30a03bb60d6202e2d51e0b1812f795ba63393990d917
description: Build custom views from the TS Users data source covering site roles, licenses, and product usage.
---
[Skip to main content](#main-content)

# TS Users Data Source

TS Users contains data about your users, such as remaining licenses, site roles, and workbooks owned by a user. Starting May 2023, TS Users includes product activation and usage data for Tableau Desktop, Tableau Prep, web authoring, and site role-specific capabilities.

If a user's site role is changed to unlicensed, their information remains in the TS Users data source. However, when a user is removed from the site, their information is also removed from TS Users within 36 hours.

## Create custom views

If you're a site admin or someone who has been granted access to the Admin Insights project, you can access the Admin Insights data sources directly from Tableau Cloud using Web Authoring or through Tableau Desktop to build custom views. For more information about connecting to Admin Insights data sources, see [Use Admin Insights to Create Custom Views](https://help.tableau.com/current/online/en-us/adminview_insights.htm).

### Example: How many licenses are being used?

Use the following steps to create a view that displays the number of licenses used.

1. Connect to the TS Users data source.
2. From the Data pane, drag Measure Names to the Rows shelf and Measure Values to the Columns shelf.
3. Right-click the Measure Names field in the Rows shelf and select Show Filter.
4. Click the Measure Names filter dropdown menu, and select Customize > Show Apply Button.
5. In the filter, select the Total Allowed Licenses and Total Occupied Licenses checkboxes, and then click Apply.

## Do more with your data

Using Tableau Prep, you can join TS Users with other Admin Insights data sources on the following fields to get more visibility into your site. If you're analyzing data from multiple Tableau Cloud sites, you must also join on "Site LUID = Site LUID".

- Join TS Users to Groups on "User LUID = User LUID"
- Join TS Users to TS Events on "User ID = Actor User Id"
- Join TS Users to Site Content on "User Email = Owner Email" or "User Email = Item Parent Project Owner Email"

For more information, see [Aggregate, Join, or Union Data](https://help.tableau.com/current/prep/en-us/prep_combine.htm) in Tableau Prep Help.

## Data schema

The following table lists the fields included in the TS Users data source. Each row of data corresponds to a unique user on the Tableau Cloud site.

<table class="simple-table" style="max-width: 100%;">
                    <colgroup><col style="width: 25%;">
                    <col style="width: 25%;">
                    <col style="width: 15%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Folder</th>
                            <th>Field Name</th>
                            <th>Type</th>
                            <th>Description</th>
                        </tr>
                        <tr>
                            <td rowspan="9">License Utilization</td>
                            <td>Allowed Creators</td>
                            <td>Number</td>
                            <td>Total number of allowed Creator licenses</td>
                        </tr>
                        <tr>
                            <td>Allowed Explorers</td>
                            <td>Number</td>
                            <td>Total number of purchased Explorer licenses</td>
                        </tr>
                        <tr>
                            <td>Allowed Viewers</td>
                            <td>Number</td>
                            <td>Total number of purchased Viewer licenses</td>
                        </tr>
                        <tr>
                            <td>Occupied Creator Licenses</td>
                            <td>Calculated field</td>
                            <td>Number of occupied Creator licenses</td>
                        </tr>
                        <tr>
                            <td>Occupied Explorer Licenses</td>
                            <td>Calculated field</td>
                            <td>Number of occupied Explorer licenses</td>
                        </tr>
                        <tr>
                            <td>Occupied Viewer Licenses</td>
                            <td>Calculated field</td>
                            <td>Number of occupied Viewer licenses</td>
                        </tr>
                        <tr>
                            <td>Total Allowed Licenses</td>
                            <td>Number</td>
                            <td>
                                <p>Total number of allowed licenses</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Total Occupied Licenses</td>
                            <td>Calculated field</td>
                            <td>Total number of occupied licenses</td>
                        </tr>
                        <tr>
                            <td>Total Remaining Licenses</td>
                            <td>Calculated field</td>
                            <td>Total number of remaining licenses</td>
                        </tr>
                        <tr>
                            <td rowspan="3">Site</td>
                            <td>Site Luid</td>
                            <td>String</td>
                            <td>LUID of the site associated with the user. Primarily useful for referencing sites in the Tableau Server API.</td>
                        </tr>
                        <tr>
                            <td>Site Name</td>
                            <td>String</td>
                            <td>Name of the Tableau Cloud site</td>
                        </tr>
                        <tr>
                            <td>Site Version</td>
                            <td>String</td>
                            <td>The version of Tableau Server running on the Tableau Cloud pod that hosts your site</td>
                        </tr>
                        <tr>
                            <td rowspan="4">Traffic to Content - Historical</td>
                            <td>Total Traffic - Data Sources</td>
                            <td>Number</td>
                            <td>
                                <p>Total number of times the user's data sources were accessed</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Total Traffic - Views</td>
                            <td>Number</td>
                            <td>Total number of times the user's views were accessed</td>
                        </tr>
                        <tr>
                            <td>Unique Visitors - Data Sources</td>
                            <td>Number</td>
                            <td>
                                <p>Number of unique users who accessed the user's data sources</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Unique Visitors - Views</td>
                            <td>Number</td>
                            <td>Number of unique users who accessed the user's views</td>
                        </tr>
                        <tr>
                            <td rowspan="8">User</td>
                            <td>User Creation Date</td>
                            <td>Date-time</td>
                            <td>Date and time the user's account was created in UTC</td>
                        </tr>
                        <tr>
                            <td>User Email</td>
                            <td>String</td>
                            <td>Email address associated with the user's account</td>
                        </tr>
                        <tr>
                            <td>User Friendly Name</td>
                            <td>String</td>
                            <td>User friendly name associated with the user's account</td>
                        </tr>
                        <tr>
                            <td>User ID</td>
                            <td>Number</td>
                            <td>Internal ID of the user</td>
                        </tr>
                        <tr>
                            <td>User License Type</td>
                            <td>String</td>
                            <td>
                                <p>User-based license associated with the user: Viewer, Explorer, or Creator.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>User LUID</td>
                            <td>String</td>
                            <td>LUID of the user. Primarily useful for referencing users in the Tableau Server API</td>
                        </tr>
                        <tr>
                            <td>User Name</td>
                            <td>String</td>
                            <td>User name associated with the user's account.</td>
                        </tr>
                        <tr>
                            <td>User Site Role</td>
                            <td>String</td>
                            <td>Site role of the user. Determines the maximum level of access a user can have on the site.</td>
                        </tr>
                        <tr>
                            <td rowspan="4">User Activity - Historical</td>
                            <td>Access Events - Data Sources</td>
                            <td>Number</td>
                            <td>Number of times the user accessed a published data source.</td>
                        </tr>
                        <tr>
                            <td>Access Events - Views</td>
                            <td>Number</td>
                            <td>Number of times the user accessed a view.</td>
                        </tr>
                        <tr>
                            <td>Publish Events - Data Sources</td>
                            <td>Number</td>
                            <td>Number of times the user published a data source.</td>
                        </tr>
                        <tr>
                            <td>Publish Events - Workbooks</td>
                            <td>Number</td>
                            <td>Number of times the user published a workbook.</td>
                        </tr>
                        <tr>
                            <td rowspan="13">User Activity - Most Recent Event</td>
                            <td>Data Source - Last Access Date</td>
                            <td>Date-time</td>
                            <td>Date and time the user last accessed a published data source in UTC</td>
                        </tr>
                        <tr>
                            <td>Data Source - Last Publish Date</td>
                            <td>Date-time</td>
                            <td>Date and time the user last published a published data source in UTC</td>
                        </tr>
                        <tr>
                            <td>Last Login Date</td>
                            <td>Date-time</td>
                            <td>Date and time the user last logged in, in UTC.</td>
                        </tr>
                        <tr>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> - Last Access Date</td>
                            <td>Date-time</td>
                            <td>Date and time the user last connected to Tableau Cloud from <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> in UTC. Only recorded when using login-based license management (LBLM) to activate <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</td>
                        </tr>
                        <tr>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> - Last Access Date (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the user last connected to Tableau Cloud from <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, adjusted by the Timezone parameter. Only recorded when using login-based license management (LBLM) to activate <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</td>
                        </tr>
                        <tr>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> - Last Product Version</td>
                            <td>String</td>
                            <td>Version of <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> that was last used to connect to Tableau Cloud. Only recorded when using login-based license management (LBLM) to activate <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</td>
                        </tr>
                        <tr>
                            <td>Tableau Prep - Last Access Date</td>
                            <td>Date-time</td>
                            <td>Date and time the user last connected to Tableau Cloud from Tableau Prep in UTC. Only recorded when using login-based license management (LBLM) to activate Tableau Prep.</td>
                        </tr>
                        <tr>
                            <td>Tableau Prep - Last Access Date (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the user last connected to Tableau Cloud from Tableau Prep, adjusted by the Timezone parameter. Only recorded when using login-based license management (LBLM) to activate Tableau Prep.</td>
                        </tr>
                        <tr>
                            <td>Tableau Prep - Last Product Version</td>
                            <td>String</td>
                            <td>Version of Tableau Prep that was last used to connect to Tableau Cloud. Only recorded when using login-based license management (LBLM) to activate Tableau Prep.</td>
                        </tr>
                        <tr>
                            <td>View - Last Access Date</td>
                            <td>Date-time</td>
                            <td>Date and time the user last accessed a view, in UTC.</td>
                        </tr>
                        <tr>
                            <td>Web Authoring - Last Access Date</td>
                            <td>Date-time</td>
                            <td>Date and time the user last accessed the web authoring environment in UTC.</td>
                        </tr>
                        <tr>
                            <td>Web Authoring - Last Access Date (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the user last accessed the web authoring environment, adjusted by the Timezone parameter.</td>
                        </tr>
                        <tr>
                            <td>Web Authoring - Last Publish Date</td>
                            <td>Date-time</td>
                            <td>Date and time the user last published a workbook, in UTC</td>
                        </tr>
                        <tr>
                            <td rowspan="7">User Content</td>
                            <td>Certified Data Sources</td>
                            <td>Number</td>
                            <td>Number of certified data sources the user owns.</td>
                        </tr>
                        <tr>
                            <td>Data Sources</td>
                            <td>Number</td>
                            <td>Number of published data sources the user owns</td>
                        </tr>
                        <tr>
                            <td>Projects</td>
                            <td>Number</td>
                            <td>Number of projects the user owns.</td>
                        </tr>
                        <tr>
                            <td>Size of Data Sources (MB)</td>
                            <td>Number</td>
                            <td>The combined size of all published data sources owned by the user, in megabytes.</td>
                        </tr>
                        <tr>
                            <td>Size of Workbooks (MB)</td>
                            <td>Number</td>
                            <td>Combined size of all workbooks owned by the user, in megabytes.</td>
                        </tr>
                        <tr>
                            <td>Views</td>
                            <td>Number</td>
                            <td>Number of views the user owns.</td>
                        </tr>
                        <tr>
                            <td>Workbooks</td>
                            <td>Number</td>
                            <td>Number of workbooks the user owns.</td>
                        </tr>
                        <tr>
                            <td rowspan="2">User Metrics</td>
                            <td>Days Since Last Login</td>
                            <td>Number</td>
                            <td>Number of days since the user last logged in.</td>
                        </tr>
                        <tr>
                            <td>User Account Age</td>
                            <td>Number</td>
                            <td>Number of days since the user's account was created</td>
                        </tr>
                        <tr>
                            <td>-</td>
                            <td>Admin Insights Published At</td>
                            <td>Date-time</td>
                            <td>Date and time the Admin Insights data source was last published in UTC</td>
                        </tr>
                    </tbody>
                </table>