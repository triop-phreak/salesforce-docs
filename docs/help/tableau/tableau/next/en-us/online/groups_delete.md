---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e875fe118d7da324774195826747d8ac61d5d080d05a00086caeb574d70ee023
title: Delete Groups
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/online/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/online/en-us/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e342d6a35364d1457692a143e3229d0ddefabcc675848d7b51b945d92a5686ff
description: Delete groups on a Tableau site and understand the effects on users.
---
[Skip to main content](#main-content)

# Delete Groups

You can delete any group with the exception of the All Users group. When you delete a group, the users are removed from the group but they are not deleted from the site.

1. Sign in to Tableau Cloud as site admin.
2. From the left navigation pane, click Groups.
3. On the Groups page, select one or more groups to delete.
4. Select Actions \> Delete.
    
    ![Groups page showing two groups selected and the Delete Group action highlighted.](/tableau/next/en-us/online/en-us/Img/groups6.png)

## Effects of deleting groups

### Groups with on-demand access

Beginning in October 2023, some sites can enable the on-demand access capability for groups. When you delete one or more groups with the on-demand access capability enabled, any embedded Tableau content that was accessible to users not provisioned on your site can no longer access the content.

### Groups in group sets

Beginning in June 2024 (Tableau 2024.2), groups can be added to group sets. When content permissions are dependent on a group set, content capabilities are evaluated when users belong to all groups in the group set. If a group that belongs to a group set is deleted then it can change user access to Tableau content when content permissions are dependent on the group set.