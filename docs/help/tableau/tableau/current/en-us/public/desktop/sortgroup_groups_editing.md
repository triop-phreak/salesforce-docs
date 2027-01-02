---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c47bd13cecb6dba0637fc4d5583f73a4a7b69a2499d8a6640ab57354644687c
title: Color a View Using Groups
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/sortgroup_groups_editing.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/sortgroup_groups_editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57d8f7dff72c54099a8f1612787b4e1767a4956ef1aa0804e5b075a7b99b7a7a
description: Color a view by selecting marks to create visual groups.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Color a View Using Groups

In addition to correcting data errors and combining dimensions, you can visually identify groups of related marks by selecting marks directly. This technique is especially useful when working with a scatter plot or a view that doesn't have headers that you can select when defining the group.

1. Press and hold the CTRL or Shift key on the keyboard to select one or more marks in the view. On a Mac, use the Shift key.
2. To create a group do one of the following:
    
    - For Tableau Desktop, click the Group button ![A paperclip attachment icon and a context menu icon.](/tableau/current/en-us/public/desktop/en-us/Img/ad-hoc1.png) on the toolbar or right-click and select Group.
    - For Tableau Server or Tableau Cloud, click the Group icon on the tooltip.
    
    ![A scatter plot with two clusters of data points, one in the lower left and one in the upper right, with a highlighted attachment icon.](/tableau/current/en-us/public/desktop/en-us/Img/ad-hoc14.png)

The selected marks are grouped and all other members are combined into an "Other" category. The new group field is automatically added to Color. For more information about grouping fields using Other, see [Include an Other Group](https://help.tableau.com/current/public/desktop/en-us/sortgroup_groups_creating.htm#Include).

![A scatter plot that displays the relationship between profit and sales, segmented by subcategory.](/tableau/current/en-us/public/desktop/en-us/Img/ad-hoc15.png)

**Note:** If there were already fields on Color, they are moved to Detail and replaced with the group field.

When you create groups by selecting marks, it's possible that the marks will represent multiple dimensions. For example, you may have a scatter plot that shows the Sales vs. Profit by Region and Sub-Category. In this case, a selection of marks will represent members of both the Region and Sub-Category dimensions. When the selection represents multiple dimensions, the Group menu lets you choose to group on All Dimensions or on a particular dimension.

![A scatter plot with a tooltip showing attachment options.](/tableau/current/en-us/public/desktop/en-us/Img/ad-hoc16.png)

In the example above, the 5 selected marks represent a region and the following sub-category combinations .

- West, Copiers
- West, Binders
- West, Accessories
- East, Copiers
- Central, Copiers
- South, Art
- South, Envelopes
- South, Labels
- West, Envelopes
- West, Labels

The views below show the results of grouping these measures on All Dimensions, Sub-Category, and Region.

<table class="table--plain">
                    <tbody>
                        <tr>
                            <th>All Dimensions</th>
                            <th>Sub-Category</th>
                            <th>Region</th>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/ad-hoc17.png" alt="A scatter plot that displays the relationship between profit and sales, segmented by subcategory.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/ad-hoc18.png" alt="A scatter plot graph with two clusters of data points.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/ad-hoc19.png" alt="A scatter plot visually represents the correlation between profit and sales, with color-coded regional distinctions.">
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: top;">The 5 marks are combined  and the rest of the marks are added to an "Other" category.</td>
                            <td style="vertical-align: top;">All marks associated with any of the three sub-categories are combined and everything else is added to an "Other" category.</td>
                            <td style="vertical-align: top;">All marks associated with the four regions are combined and everything else is added to an "Other" category.</td>
                        </tr>
                    </tbody>
                </table>