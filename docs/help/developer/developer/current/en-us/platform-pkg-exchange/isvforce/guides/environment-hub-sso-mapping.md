---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3eef936f1e032b39ca98543426dbbe642afce4f681e69058f998adb691ea67f4
title: Single Sign-on in the Environment Hub
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/environment-hub-sso-mapping.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/environment-hub-sso-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77c1a13bb877c50fd12b70836d518248c3c35892f8a32b3e47786a2fddf33f31
products:
  - AppExchange
---

# Single Sign-on in the Environment Hub

Developing, testing, and deploying apps means switching between multiple Salesforce environments and providing login credentials each time. Single sign-on (SSO) simplifies this process by letting an Environment Hub user log in to member orgs without reauthenticating. You can set up SSO by defining user mappings manually, using Federation IDs, or creating a formula.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic ([not available in all orgs](https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&type=5)) and Lightning Experience|
|Available in: **Enterprise**, **Performance**, and **Unlimited** Editions|

The Environment Hub supports these SSO methods for matching users.

|SSO Method|Description|
|----------|-----------|
|Mapped Users|Match users in the Environment Hub to users in a member org manually. Mapped Users is the default method for SSO user mappings defined from the member detail page.|
|Federation ID|Match users who have the same Federation ID in both the Environment Hub and a member org.|
|User Name Formula|Match users in the Environment Hub and a member org according to a formula that you define.|

If you specify multiple SSO methods, they’re evaluated in this order: (1) Mapped Users, (2) Federation ID, and (3) User Name Formula. The first method that results in a match is used to log in the user, and the other methods are ignored. If a matching user can’t be identified, the Environment Hub directs the user to the standard Salesforce login page.

**note:** SSO doesn’t work for newly added users or for user mappings defined in a sandbox org. Only add users, edit user information, or define SSO user mappings in the parent org for the sandbox.

