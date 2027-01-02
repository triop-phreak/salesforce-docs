---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90a0a11b4276817e127d42879b9816da7fb155ceee633366d3c777440a84572e
title: Assign Access to the Checkout Management App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/cma-grant-access.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/cma-grant-access.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28bc6e996cc8e4f825a16680ec817e26f75ea70becd86ea83764d8822e1e12e1
products:
  - AppExchange
---

# Assign Access to the Checkout Management App

Use permission sets to give team members the right level of access to the Checkout Management App (CMA). You can assign the CMA Standard User permission set or CMA Admin User permission set, depending on the features team members must access.

**Audience:** ISV Partners Using the Checkout Management App

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To assign a permissions set:|Assign Permission Sets|

Standard users have read-only access to the dashboard and object records and can’t view or update notification settings. System Admins or users with the CMA Admin User permission set have full access to the dashboard, notifications, and objects, including the ability to edit objects. Assign the CMA Admin User permission set only to users who administer or manage the CMA.

## Steps

1.  Log in to the org where the CMA is installed.

2.  From Setup, enter `Users` in the Quick Find box, and then click **Users**.

3.  Select a user.

4.  In the Permission Set Assignments related list, click **Edit Assignments**.

5.  Select the CMA Standard User or CMA Admin User permission set, and then click **Add**.

6.  Click **Save**.


