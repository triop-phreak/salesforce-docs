---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62d320e497dc56d4172e1d4d583c87ad20af13bda122646af02b584075184127
title: SCIM API Authentication
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/scim-api/docs/authentication.md
canonical_url: https://help.tableau.com/v0.0/api/scim-api/en-us/docs/authentication.html
source_site: help.tableau.com
content_type: documentation
content_hash: 5f42058bc944ab194ec50428f524876e18f0a7df118941ce3686f12825387ade
description: Documentation for the Tableau SCIM API
---
# SCIM API Authentication

  

**In this section:**

### Step 1: Add SCIM secret

After enabling SCIM and generating the secret using the procedure described in [Enable SCIM support](https://help.tableau.com/current/online/en-us/scim_config_online.htm#step-2-enable-scim-support), add the secret to the authorization header for all API requests.

**Example Header**

`Authorization: Bearer fn5V9eazQqCGcnDq7UMUnw==:onbq-F2Q8HdyByJG6mi1yaWKcRlhrpDirVSz7o3-U8k='`

### Step 2: Next steps

Use the following APIs to perform provisioning and management tasks, including the bearer token in the authorization header in every request.

| Users Methods | Groups Methods |
| --- | --- |
| [Add User](https://help.tableau.com/v0.0/api/scim-api/en-us/docs/users.html#add-user) | [Create Group](https://help.tableau.com/v0.0/api/scim-api/en-us/docs/groups.html#create-group) |
| [Get User](https://help.tableau.com/v0.0/api/scim-api/en-us/docs/users.html#get-user) | [Get Group](https://help.tableau.com/v0.0/api/scim-api/en-us/docs/groups.html#get-group) |
| [List Users](https://help.tableau.com/v0.0/api/scim-api/en-us/docs/users.html#list-users) | [List Groups](https://help.tableau.com/v0.0/api/scim-api/en-us/docs/groups.html#list-groups) |
| [Update User](https://help.tableau.com/v0.0/api/scim-api/en-us/docs/users.html#) | [Update Group](https://help.tableau.com/v0.0/api/scim-api/en-us/docs/groups.html#update-group) |
| [Delete User](https://help.tableau.com/v0.0/api/scim-api/en-us/docs/users.html#delete-user) | [Delete Group](https://help.tableau.com/v0.0/api/scim-api/en-us/docs/groups.html#delete-group) |
| [Change User Site Role](https://help.tableau.com/v0.0/api/scim-api/en-us/docs/users.html#change-user-site-role) | [Change Group Name](https://help.tableau.com/v0.0/api/scim-api/en-us/docs/groups.html#change-group-name) |
| [Change User License Status](https://help.tableau.com/v0.0/api/scim-api/en-us/docs/users.html#change-user-license-status) | [Add Group Members](https://help.tableau.com/v0.0/api/scim-api/en-us/docs/groups.html#add-group-members) |
|   | [Remove Group Members](https://help.tableau.com/v0.0/api/scim-api/en-us/docs/groups.html#remove-group-members) |