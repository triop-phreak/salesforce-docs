---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39d47b313655beaea835c5af0ce2c19731b3c4fd20d4a2e090f11361d202bcaf
title: Use a Federation ID or Formula for SSO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/environment-hub-sso-mapping-federation-formula.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/environment-hub-sso-mapping-federation-formula.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8c989295265a55a0e0b8ebb576cc926028f795dd948a17cad8b500a4491864b
products:
  - AppExchange
---

# Use a Federation ID or Formula for SSO

You can match an Environment Hub user with a user in a member org using a Federation ID or a user name formula. For either method, enable SSO in the hub member org first.

This topic covers SSO Method 2 (Federation ID) and SSO Method 3 (User Name Formula). SSO Method 1 is Mapped Users, which matches users manually. To set it up, see [Define an SSO User Mapping](https://developer.salesforce.com/docs/platform/isvforce/guide/environment-hub-sso-mapping-create.md). For an overview of all three methods, see [Single Sign-on in the Environment Hub](https://developer.salesforce.com/docs/platform/isvforce/guide/environment-hub-sso-mapping.md).

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To set up and configure the Environment Hub:|Manage Environment Hub|

## Steps

1.  Log in to the Environment Hub, and then select a member org. If you don’t see any member orgs, check your list view.

2.  Go to SSO Settings, and then choose a method.

    | Method | Description | Steps |
    | ------ | ----------- | ----- |
    | **SSO Method 2 - Federation ID** | Match users who have the same Federation ID in both the Environment Hub and a member org. | Select the checkbox. |
    | **SSO Method 3 - User Name Formula** | Match users in the Environment Hub and a member org according to a formula that you define. | Select the checkbox, and then define a formula. For example, to match the first part of the username (the part before the “@” sign) with an explicit domain name, enter `LEFT($User.Username, FIND("@", $User.Username)) & ("mydev.org")`. |

3.  Select **Save**.


