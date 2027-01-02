---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f95cf15bfaeee7ea865b2cd1b747374a6a1a3b6a89c4f8707324966d366f0d0b
title: Group Your Data
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/sortgroup_groups_creating.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/sortgroup_groups_creating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d355ee19c680947a3981c07f1276751410ec29c8560e0c76d62fd909d8b7c448
description: Create groups to combine related members in a field.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Group Your Data

You can create a group to combine related members in a field. For example, if you are working with a view that shows average test scores by major, you might want to group certain majors together to create major categories. English and History might be combined into a group called Liberal Arts Majors, while Biology and Physics might be grouped as Science Majors.

Groups are useful for both correcting data errors (e.g., combining CA, Calif., and California into one data point) as well as answering "what if" type questions (e.g., "What if we combined the East and West regions?).

## Create a group

There are multiple ways to create a group. You can create a group from a field in the **Data** pane, or by selecting data in the view and then clicking the group icon.

### Create a group by selecting data in the view

1. In the view, select one or more data points and then, on the tooltip that appears, click the group icon ![A paperclip attachment icon and a context menu icon.](/tableau/current/en-us/public/desktop/en-us/Img/ad-hoc1.png).
    
    **Note**: You can also select the group icon on the toolbar at the top of the workspace.
    
    If there are multiple levels of detail in the view, you must select a level to group the members. You can select to group all dimensions, or just one.

### Create a group from a field in the Data pane

1. In the **Data** pane, right-click a field and select **Create** > **Group**.
    
    ![A field in the data pane with a context menu showing where to group fields or create a calculated field.](/tableau/current/en-us/public/desktop/en-us/Img/ad-hoc4.png)
2. In the Create Group dialog box, select several members that you want to group, and then click Group.
    
    ![An edit group dialog box with three groups: storage, supplies, and tables.](/tableau/current/en-us/public/desktop/en-us/Img/ad-hoc6.png)

The selected members are combined into a single group. A default name is created using the combined member names.

To rename the group, select it in the list and click Rename.

**Tip**: You can search for members using the **Find** option near the bottom-right of the dialog box. (Tableau Desktop only)

![An edit group dialog box.](/tableau/current/en-us/public/desktop/en-us/Img/ad-hoc7.png)

## Include an Other Group

When you create groups in Tableau, you have the option to group all remaining, or non-grouped members in an Other group.

The Include Other option is useful for highlighting certain groups or comparing specific groups against everything else. For example, if have a view that shows sales versus profit product category, you might want to highlight the high and low performing categories in the view, and group all the other categories into an "Other" group.

<table>
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Includes Other</th>
                            <th>Does not include Other</th>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/ad-hoc24.png" alt="A scatter plot graph is used to illustrate the correlation between profit and sales among three categories of performers: high, low, and others.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/ad-hoc25.png" alt="A scatter plot illustrates the correlation between profit and sales across eight product categories.">
                            </td>
                        </tr>
                    </tbody>
                </table>

**To include an Other group:**

1. In the **Data** pane, right-click the group field and select Edit Group.
2. In the Edit Group dialog box, select Include 'Other'.
    
    ![An edit group dialog box with a list of three groups: Other, High Performers, and Low Performers.](/tableau/current/en-us/public/desktop/en-us/Img/ad-hoc23.png)

## Edit a Group

After you have created a grouped field, you can add and remove members from the groups, create new groups, change the default group names, and change the name of the grouped field. You can make some changes directly in the view, and others through the Edit Group dialog box.

**To add members to an existing group:**

- In the **Data** pane, right-click the group field, and then click Edit Group.
    
    ![A field in the data pane with a context menu showing where to select Edit Group.](/tableau/current/en-us/public/desktop/en-us/Img/ad-hoc8.png)
- In the Edit Group dialog box, select one or more members and drag them into the group you want.
- Click OK.

**To remove members from an existing group:**

- In the **Data** pane, right-click the group field, and then click Edit Group.
- In the Edit Group dialog box, select one or more members, and then click Ungroup.
    
    The members are removed from the current group. If you have an Other group, the members are added to it.
- Click **OK**.

To create a new group in a group field:

- In the **Data** pane, right-click the group field, and then click Edit Group.
- In the Edit Group dialog box, select one or more members, and then click Group.
- Click OK.

**Note:** To rename a group, select the group in the Edit Group dialog box, and then click **Rename**.

## See also

[Color a View Using Groups](https://help.tableau.com/current/public/desktop/en-us/sortgroup_groups_editing.htm)

[Correct Data Errors or Combine Dimension Members by Grouping Your Data](https://help.tableau.com/current/public/desktop/en-us/sortgroup_groups.htm)

## Other articles in this section