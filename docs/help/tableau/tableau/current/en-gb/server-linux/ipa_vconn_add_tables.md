---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc7f491420b42b768b6ebe691684f682997b13faabb4da1e9361f440edbc1fcc
title: Add Tables to the Connection
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/ipa_vconn_add_tables.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/ipa_vconn_add_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8b16c88edc4821b9277401ab5a5e7f60ec4c5b54e22c7e612682bd438a4383e
description: Quick help on adding tables to a virtual connection and setting table mode.
products:
  - Tableau Data Management
---
[Skip to main content](#main-content)

# Add Tables to the Connection

On the Tables tab:

Add tables to the connection

**Add tables**

Choose an option:

- On the left, under **Tables**, double-click table names or select and drag them to the **Tables** pane on the right. Include an entitlement table, if you're using one.
- Select ![New Custom SQL button](/tableau/current/en-gb/server-linux/en-gb/Img/ipa_New_Custom_SQL_btn.png) to create a custom table schema, or select Convert to Custom SQL on an existing table and use it as a starting point for Custom SQL.

Select ![The refresh data icon in the virtual connection editor toolbar](/tableau/current/en-gb/server-linux/en-gb/Img/ipa_vconns_refresh_icon.png) to get the latest data from the database for all the connections.

**View and edit table details**

1. Select a table in the Tables tab.
2. In the Table Details section, select a column value to make edits like hide or rename a column, or change the data type.

Select live or extract mode for tables

Set individual tables to either live or extract mode:

- Live Only - Queried directly from the database. (Live is the default.)
- Extracts Only - Extracted and saved to Tableau.

Under Tables, select the table or tables you want to change the mode for and select Actions, and Change to Live or Change to Extract.

- Select Create Pending Extracts to create extracts, or Refresh All Extracts to refresh them after creation.
- Select a table's Actions menu (...) > Extract Settings to configure the extract for incremental refresh.
- Schedule extract refreshes on the virtual connection page after you publish the connection.  
    [Read schedule extract topic](https://help.tableau.com/current/server-linux/en-gb/dm_vconn_extract.htm)

Set the table visibility state

Use the Visibility toggle to show or hide tables from users.

![Tick means show](/tableau/current/en-gb/server-linux/en-gb/Img/ipa_vconn_check_mark_show.png) Users can see table data. Create a policy to govern which data users can see. (Visible is the default.)

![X means hide](/tableau/current/en-gb/server-linux/en-gb/Img/ipa_vconn_x_hide.png) Users can’t see table data. You can use hidden tables in a data policy and as an entitlement table.

See table details

Select a table at the top of the Tables tab to see its details below.

Switch the table information you see using these icons:

![Tag icon represents column data type.](/tableau/current/en-gb/server-linux/en-gb/Img/ipa_Tag_16px_medium.png) Data type for each column.

![Table icon represents column sample data.](/tableau/current/en-gb/server-linux/en-gb/Img/ipa_Table_16px_medium.png) Sample data for each column.

![Profile icon represents the column value range.](/tableau/current/en-gb/server-linux/en-gb/Img/ipa_Panes_show_16px_medium.png) Range of values in a histogram for each column selected.

**Quick clip**: View your table details.

Your browser does not support the video tag.

See Linked keys by selecting ![table icon](/tableau/current/en-gb/server-linux/en-gb/Img/ipa_Table_16px_medium.png) to see which columns link to other tables. Linked keys appear only when databases have primary and foreign key information.

Publish the connection and set permissions

### Save a draft or publish a connection

Your connection is automatically saved as a draft while you work. Manually save the draft by clicking ![Save icon](/tableau/current/en-gb/server-linux/en-gb/Img/ipa_Save_16px_medium.png).

To share a new virtual connection with other users, you need to publish it.

1. Click ![Publish button](/tableau/current/en-gb/server-linux/en-gb/Img/ipa_vconn_publish_btn.png) in the upper right corner of the editor.
2. Type a name for the connection in the Name field.
3. Select a project to save the connection to.
4. Click ![Publish button](/tableau/current/en-gb/server-linux/en-gb/Img/ipa_vconn_publish_btn.png)

When you edit an existing connection, it remains available to users in its current published state.

- To save updates to a draft, click ![Save icon](/tableau/current/en-gb/server-linux/en-gb/Img/ipa_Save_16px_medium.png).
- To make the updated connection available to users, click ![Publish button](/tableau/current/en-gb/server-linux/en-gb/Img/ipa_vconn_publish_btn.png)

### Set permissions so others can use the connection

You've published the connection, and you're ready to let others use it. To do this, set the Connect capability to Allowed.

1. Navigate to the virtual connection.
2. Open the Actions menu (...) and click Permissions.
3. Select the box under the Connect icon so that connect is allowed for all users.
    
    ![Connect capability tick box under Permissions Rules](/tableau/current/en-gb/server-linux/en-gb/Img/ipa_vconn_connect_capability.png)
4. Click Save.

[Read publish and permissions topic](https://help.tableau.com/current/server-linux/en-gb/dm_vconn_publish_save.htm)

[Read virtual connections topic](https://help.tableau.com/current/server-linux/en-gb/dm_vconn_create_conn.htm)

## Related tasks

[About the Virtual Connection Editor](https://help.tableau.com/current/server-linux/en-gb/ipa_vconn_about_editor.htm)

[About Data Policies](https://help.tableau.com/current/server-linux/en-gb/ipa_vconn_about_data_policy.htm)

[Create and Test Data Policies](https://help.tableau.com/current/server-linux/en-gb/ipa_vconn_create_data_policy.htm)

Not finding what you need?

Go online to see [all Tableau help](https://www.tableau.com/en-gb/support/help)