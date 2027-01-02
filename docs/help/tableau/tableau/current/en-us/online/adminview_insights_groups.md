---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6a703818716906c0e9b9627ff74a6498f20d1ed361196de781b64bb48a07e39
title: Groups Data Source
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/adminview_insights_groups.md
canonical_url: https://help.tableau.com/current/online/en-us/adminview_insights_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c4f442f3c25fd39efd3cf693236135f81d766badebe733e78b7c647504df941
description: Build custom views from the Groups data source to analyze group membership on your site.
---
[Skip to main content](#main-content)

# Groups Data Source

The Groups data source identifies group membership of users on the site. There's one row of data for each unique combination of group and user pairing. Groups without members, and users not in a group, are included as a row of data with null values represented as "NULL".

## Create custom views

If you're a site admin or someone who has been granted access to the Admin Insights project, you can access the Admin Insights data sources directly from Tableau Cloud using Web Authoring or through Tableau Desktop to build custom views. For more information about connecting to Admin Insights data sources, see [Use Admin Insights to Create Custom Views](https://help.tableau.com/current/online/en-us/adminview_insights.htm).

### Example: Which users are in a given group?

Use the following steps to create a view that displays the users in a group.

1. Connect to the Groups data source.
2. From the Data pane, drag Group Name to the Rows shelf.
3. (Optional) In the view, select the groups you want to explore, and then select Keep Only.
4. From the Data pane, drag User Email to the Rows shelf, placing it to the right of the Group Name field.

## Do more with your data

Using Tableau Prep, you can join Groups with other Admin Insights data sources on the following fields to get more visibility into your site. If you're analyzing data from multiple Tableau Cloud sites, you must also join on "Site LUID = Site LUID".

- Join Groups to TS Users on "User LUID = User LUID"

For more information, see [Aggregate, Join, or Union Data](https://help.tableau.com/current/prep/en-us/prep_combine.htm) in Tableau Prep Help.

## Data schema

The following table lists the fields included in the Groups data source. Each row of data corresponds to a unique combination of group and user pairing.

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
                            <td rowspan="4">Group</td>
                            <td>Group Is Licensed On Site</td>
                            <td>Boolean</td>
                            <td>Whether or not Grant License on Sign In is enabled</td>
                        </tr>
                        <tr>
                            <td>Group LUID</td>
                            <td>String</td>
                            <td>LUID of the group associated with the user. Primarily useful for referencing a group in the REST API.</td>
                        </tr>
                        <tr>
                            <td>Group Minimum Site Role</td>
                            <td>String</td>
                            <td>Minimum site role associated with the group. Will be null if Grant License on Sign In is not enabled.</td>
                        </tr>
                        <tr>
                            <td>Group Name</td>
                            <td>String</td>
                            <td>Name of the group</td>
                        </tr>
                        <tr>
                            <td rowspan="2">Site</td>
                            <td>Site LUID</td>
                            <td>String</td>
                            <td>LUID of the site associated with the user. Primarily useful for referencing a site in the REST API.</td>
                        </tr>
                        <tr>
                            <td>Site Name</td>
                            <td>String</td>
                            <td>Name of the site associated with the user</td>
                        </tr>
                        <tr>
                            <td rowspan="2">User</td>
                            <td>User Email</td>
                            <td>String</td>
                            <td>
                                <p>Email address associated with the user's account</p>
                            </td>
                        </tr>
                        <tr>
                            <td>User LUID</td>
                            <td>String</td>
                            <td>LUID of the user. Primarily useful for referencing users in the REST API</td>
                        </tr>
                        <tr>
                            <td rowspan="3">-</td>
                            <td>Admin Insights Published At</td>
                            <td>Date-time</td>
                            <td>Date and time the Admin Insights data source was last published in UTC</td>
                        </tr>
                        <tr>
                            <td>Count of Distinct Groups</td>
                            <td>Number</td>
                            <td>Distinct count of groups on the site</td>
                        </tr>
                        <tr>
                            <td>Count of Distinct Users</td>
                            <td>Number</td>
                            <td>Distinct count of users on the site</td>
                        </tr>
                    </tbody>
                </table>