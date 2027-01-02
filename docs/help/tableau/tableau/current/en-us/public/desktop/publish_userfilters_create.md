---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 123725fbe2585061bbb47999bc5af74a282c53ff2e1d8435f0f86df48e2da76d
title: Create a User Filter and Secure it for Publishing
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/publish_userfilters_create.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/publish_userfilters_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe8277166f1285b9cbb47f04e22087fcf71de32308c8f07749a8f9f70427a649
description: Create a user filter and secure it for publishing to implement row-level security.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Create a User Filter and Secure it for Publishing

## Prerequisites

To implement row-level security (RLS) with a live data source, follow the steps below.

To implement RLS with an extract, there are some extra steps and considerations. For more information see [Requirements for RLS with extract data sources](https://help.tableau.com/current/public/desktop/en-us/publish_userfilters.htm#rls-extract-req).

**Note:** For information on the alternatives you can use to implement RLS in Tableau, see an [Overview of Row-Level Security Options in Tableau](https://help.tableau.com/v2021.4/server/en-us/rls_options_overview.htm).

## Create a user filter and map users to values manually

User-based filtering is one option to help secure your data source or workbook using RLS. This procedure is best for a small and fairly static set of users or groups, and only a small number of workbooks that need user filters.

1. In Tableau Desktop, open the workbook and connect to the data you want to filter.
2. Navigate to the worksheet that you want to apply a filter to.
3. Select Server > Create User Filter. Then select the field you want to use for filtering the view, such as Region.
4. If prompted, sign in to your server or site.
5. In the User Filter dialog box, name the filter. We’ll use Regional Managers.
6. Select a user or group on the left, then indicate which values on the right they should be able to see. Repeat this process for each user or group, and click OK when you’re done mapping users to values.
    
    For this example, Andrew Allen is set up to see the East region.
    
    ![A user filter dialog box with a list of users and a region selection section.](/tableau/current/en-us/public/desktop/en-us/Img/exuserfilter4.png)
7. After you create the user filter, it appears in the Sets area of the Data pane.
8. Drag the user filter to the **Filters** shelf. The filter becomes a context filter, and the view adjusts to show data that you are allowed to see.
    
    ![A Tableau worksheet with the Regional Managers field added to the Filters card.](/tableau/current/en-us/public/desktop/en-us/Img/exuserfilter6.png)

### To test or fine-tune the filter:

- If the view appears as a blank canvas, you need to allow yourself or a group you are a member of to see a region. In the Sets area of the Data pane, open the drop-down menu on the user filter, and then select Edit Set.
- To preview how the filter works in the published view, in the lower-right corner of the workbook, open the **Filter as User** menu, and select the user or group from the list.
    
    **Note:** Previewing is not available if the workbook connects to a published data source.
- To return to viewing the workbook as yourself, in the top right corner of the Filter as User menu, select Reset.
- To copy the mapping selections you set on one user or group to another (rather than manually mapping the same settings), see [Copy selected field values from one user to another](#copy-selection).

**Known Limitations**

If you're using Tableau Desktop and a published data source, note that calculations containing both an LOD expression and a user function can't be computed properly in Tableau Desktop. These calculations appear in the published data source, but the calculation is removed when a workbook is created using that data source.

> [!IMPORTANT]
> 
> Important: When you publish the workbook, you need to take additional steps to make sure users cannot edit the workbook and remove the filter. For information, see [Secure user filters on published content](#publish-user-filters).

## Create a dynamic filter using a security field in the data

The steps below are based on the following view, which shows annual sales performance for a list of regional managers.

![A bar chart that displays sales figures by manager and year.](/tableau/current/en-us/public/desktop/en-us/Img/filterfunctions1.png)

As described in [Restrict Access at the Data Row Level](https://help.tableau.com/current/public/desktop/en-us/publish_userfilters.htm#how-user-filters-work), this approach requires the database to contain the field you want to use for filtering.

For this example, the data includes a _reference table_ called People, which contains two columns: Region and Manager. Names in the Manager field match Tableau Cloud or Tableau Server user names, and we’ll use this field for filtering.

You can follow along using the Superstore data that comes with Tableau Desktop, although the fields and values do not match exactly.

### Connect to the data and set up the user filter

1. In Tableau Desktop, open the workbook and connect to the data you want to filter. In this example, we use a table called Orders.
2. Double click the Orders table to open the join canvas. Add the reference table (People) with a left join. For this example, join on the field Region.
3. On the worksheet, select Analysis > Create Calculated Field, and create the following field, named "User is a manager".
    
    `USERNAME() = [Manager]`
    
    ![](/tableau/current/en-us/public/desktop/en-us/Img/userfilter-calc-field.png)
    
    This calculation returns TRUE if the user name of the person signed in to the server exists in the manager column of the People table.
4. Add the User is a manager field to the Filters shelf.
5. In the Filter dialog box, select True, and then click OK.
    
    This sets the filter so that only people who are managers can see the data in the view. If you are not listed in the Manager field, your view while authoring might appear as a blank canvas.
6. See how the view looks to a particular person: in the lower-right, open the Filter as User menu, and select someone you know is a manager.

> [!IMPORTANT]
> 
> As with a manual user filter, you need to take steps to [Secure user filters on published content](#publish-user-filters).

## Filter a data source

Rather than maintain user filters and special permissions on each published workbook, you can filter a data source, and then publish the data source to make it available as a shared, one-to-many resource for anyone who uses that data.

This procedure builds from the dynamic-filter approach described in this topic.

1. Complete the steps in [Create a dynamic filter using a security field in the data](#dynamic).
2. In the lower-left area of Tableau Desktop, select the Data Source tab.
3. In the upper-right area of the Data Source page, under Filter, click Add.
    
    ![](/tableau/current/en-us/public/desktop/en-us/Img/filter_datasource1.png)
4. In the Edit Data Source Filters dialog box, click Add, add the calculated field you created for the dynamic filter (User is a manager), and set the filter to True. Click OK until you get back to the Data Source page.

### Global filters and data source filters

When you create a data source filter, any global filters that use that data source are displayed automatically in the Edit Data Source Filters dialog box to make it easy for you to promote a global filter to be a data source filter. To promote the global filter to be a data source filter, click OK.

![Edit Data Source Filters dialog.](/tableau/current/en-us/public/desktop/en-us/Img/global_filter_dsfilter_autopromote.png)

If you promote a global filter to be a data source filter, that global filter will no longer be visible in worksheets of the workbook (because it becomes a data source filter).

**Note**: Be aware that you do not need to select a global filter in the Edit Data Source Filters dialog box to promote it. When you click OK, all global filters in the list will be promoted. To prevent a global filter from being promoted to a data source filter, select the global filter in the Edit Data Source Filters dialog box, and then click Remove.  

## Secure user filters on published content

When you publish a workbook or data source with user filters, you need to set permissions to make sure that users opening your workbook or connecting to your Tableau Server data source cannot remove the filter, thereby gaining access to all of the data.

**Notes**

- Before publishing, we recommend that you consult with your Tableau administrator regarding any existing policies in your organization, particularly for setting permissions. See also [Set Permissions as You Publish a Data Source or Workbook](https://help.tableau.com/current/public/desktop/en-us/publish_workbooks_permissions_add.htm).
- This information applies to publishing data sources with live connections and extracts whose data is stored as multiple tables.

**Permissions settings**

To secure user filters, the following capabilities must be set to Deny, either during publishing, or afterward on the server.

<table class="simple-table">
                    <colgroup><col>
                    <col>
                    </colgroup><thead>
                        <tr>
                            <th>Workbooks</th>
                            <th>Data sources</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <ul>
                                    <li>Web Edit</li>
                                    <li>Download/Save a copy</li>
                                    <li>Set Permissions</li>
                                </ul>
                            </td>
                            <td>
                                <ul>
                                    <li>Save</li>
                                    <li>Download </li>
                                    <li>Set Permissions</li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Copy selected field values from one user to another

When you’re creating a user filter manually, after you map a user or group to data values (members), you might want to map another user or group in the same way. You can do this by copying and pasting the settings.

1. In the Data pane, under Sets, select a user filter. Click the drop-down arrow and select Edit Set.
2. In the User Filter dialog box, select the user or group on which you want to paste settings from another user or group.
3. Click Copy From, and select the user or group whose settings you want to copy.
    
    ![A dialog box displaying a list of users with a filter applied.](/tableau/current/en-us/public/desktop/en-us/Img/userfilter8.png)