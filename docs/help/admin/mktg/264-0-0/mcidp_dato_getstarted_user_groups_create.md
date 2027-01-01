---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52e85adc46dd47720a1d2c8a17116eaf9b0e7a3a7d440757c1408bd071beefb0
title: Create a User Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_dato_getstarted_user_groups_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_dato_getstarted_user_groups_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 265d8ccb9a755deb970401a711f2ec131b53591cd67dd6179641d2fdca198591
description: Create a user group to apply content permissions and workspace filters to a group of users who need access to specific accounts or workspaces.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a User Group

Create a user group to apply content permissions and workspace filters to a group of users who need access to specific accounts or workspaces.

1. To the right of the navigation bar click the dropdown arrow and then click the account workspace settings gear icon.
2. From the account menu select **User Groups** and then click **Create New**.
3. Name your user group.
4. Configure the content permissions.
    1. To apply account and workspace permissions, click **Manage Account & Workspaces** and select the accounts that you want the user group to access.
    2. To enable access to specific workspaces, click the arrow next to the account and select the relevant workspaces.
    3. Save your selection.
    4. To restrict access to particular measurements or dimensions, select **Restrict**, and then click **Manage**.
    5. Select the field you want to restrict and use the arrows to move them into the restricted column.
    6. Save your selection.
5. Apply workspace group filters. Filters restrict query results from displaying selected dimensions, custom dimensions and custom measurements.
    1. To filter out specific fields, select the workspace from the dropdown, and then click **Add** to select the fields.
    2. Save your selection.
    3. To filter by a date range, select **Time Period**.
6. To add a user to a group, search for the user by email in the **Apply to Users** section, and then use the arrows to add or remove users. You can manage a user group only in the account that it was created in. Also, users must be created in the same account to be added to a user group.
7. Save the user group.