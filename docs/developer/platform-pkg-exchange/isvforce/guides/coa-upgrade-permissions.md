---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23ddd48873cbfb1f14f85377ae653c03e5b735b02904c84048c42c5b7e84c626
title: Assign Permission Sets to Channel Order App Users
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/coa-upgrade-permissions.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/coa-upgrade-permissions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d6d0825a38c448fa302de04719e4cb8ac54740ae088138566ebafdf264babf3
products:
  - AppExchange
---

# Assign Permission Sets to Channel Order App Users

If you’re upgrading to Channel Order App (COA) v2 and later, assign permission sets to give team members access to the app. Assign the COA User permission set to users who submit and manage customer orders. Assign the COA Admin User permission to users who need full access to the app’s objects and features, including the ability to set up a connection to Salesforce.

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To assign a permission set:|Assign Permissions Sets|

## Steps

1.  Log in to the org where the COA is installed.

2.  From Setup, enter `Users` in the Quick Find box, then click **Users**.

3.  Select a user.

4.  In the Permission Set Assignments related list, click **Edit Assignments**.

5.  Select the COA User or COA Admin User permission set, and click **Add**.

6.  Click **Save**.


