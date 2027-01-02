---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8299e4ee3eb89a882fb6491a0d9b88b3c1d28b8cc88dd63b2b75a71eee4e2926
title: Test Row-Level Security with Preview as User
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/dm_vconn_test_preview.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/dm_vconn_test_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1038b6199a8a8f6ce4031405ecdb5005487f488682c53251f8a1484a73df64e4
description: Test a virtual connection data policy using Preview as user to verify row-level security.
products:
  - Tableau Data Management
---
[Skip to main content](#main-content)

# Test Row-Level Security with Preview as User

Use Preview as user to test your data policy. You can see the data as the user sees it and ensure that row-level security is working as expected. This helps when the data policy keeps you from seeing the rows in the table (for example, if only salespeople can see rows and you’re not a salesperson).

To preview the data when the data policy is applied:

1. Select a table.
2. In the Table Details section, tick the With policy applied box.
3. Click Preview as user, select a Group (optional) and a User.
4. Verify that the policy shows the correct data for that user in the table details.
5. Repeat for other users as needed.

> [!TIP]
> 
> In Table Details, click ![Pane icon that shows the range of values in a column for a data policy.](/tableau/next/en-gb/online/en-gb/Img/ipa_Panes_show_16px_medium.png) to show the range of values for a column, including which values appear and which are filtered out by the data policy. Select one or two columns that are good indicators that the policy is correctly filtering the data.

## Who can do this

To test a virtual connection, you must

- have credentials to the database that the virtual connection connects to, and
- be a server or site administrator, or a Creator.

## Next step

After you test your data policy, when you're ready to share the virtual connection with others, see [Publish a Virtual Connection and Set Permissions](https://help.tableau.com/v0.0/online/en-gb/dm_vconn_publish_save.htm).