---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6fa3d963e86619b21861ee5b1d6b54e93f4105b87c8f226834801334f7470d5
title: Define an SSO User Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/environment-hub-sso-mapping-create.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/environment-hub-sso-mapping-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a623b776780ca587ae914b8ac32c0a3fce7f1aeb7d83151adcd556d0700b233
products:
  - AppExchange
---

# Define an SSO User Mapping

You can manually define a single-sign on (SSO) user mapping between a user in the Environment Hub and a user in a member org. Before you define a user mapping, enable SSO in the hub member org.

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To set up and configure the Environment Hub:|Manage Environment Hub|

User mappings can be many-to-one but not one-to-many. In other words, you can associate multiple users in the Environment Hub to one user in a member org. For example, if you wanted members of your QA team to log in to a test org as the same user, you could define user mappings.

## Steps

1.  Log in to the Environment Hub, and then select a member org. If you don’t see any member orgs, check your list view.

2.  Go to the Single Sign-On User Mappings related list, and then select **New SSO User Mapping**.

3.  Enter the username of the user that you want to map in the member org, and then look up a user in the Environment Hub.

4.  Select **Save**.


