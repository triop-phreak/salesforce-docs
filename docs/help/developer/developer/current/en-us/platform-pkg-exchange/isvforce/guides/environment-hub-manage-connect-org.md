---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32184701e5637199b526602ece93640d0b3e693c5e4b74d6b3b6c35c02232ddd
title: Connect an Org to the Environment Hub
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/environment-hub-manage-connect-org.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/environment-hub-manage-connect-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03dde4b686724b54b065f68ab745718a37c4308545ad66200150bdbcf80baed2
products:
  - AppExchange
---

# Connect an Org to the Environment Hub

You can connect existing Salesforce orgs to the Environment Hub, allowing you to manage all your development, test, and trial environments (except scratch orgs) from one location. When you connect an org to the hub, related orgs are automatically discovered so you don’t have to manually connect them.

## Before You Begin

| User Permissions Needed                                         |                                         |
| --------------------------------------------------------------- | --------------------------------------- |
| To connect or disconnect an org to or from the Environment Hub: | Connect Organization to Environment Hub |

The following types of related orgs are automatically discovered.

- For any organization, all sandbox orgs created from it
- For a managed 1GP packaging org, all its related patch orgs
- For a Trialforce Management Org, all Trialforce Source Orgs created from it
- For an org with the License Management App (LMA) installed, any release org with a managed package registered in the LMA

**note:** You can't connect a sandbox org to the Environment Hub directly. If you want to connect a sandbox, first connect the org used to create the sandbox to the Environment Hub. Then, refresh the sandbox org. The refresh automatically adds it as a hub member.

## Steps

1.  From the App Launcher, select **Environment Hub**, and then select **Connect Org**.

2.  Enter the admin username for the org that you want to connect and, optionally, a short description. If your hub has many members, a description makes it easier to find the org later.

3.  By default, single sign-on (SSO) is enabled for the org you connected. To disable SSO, deselect **Auto-enable SSO for this org**.

4.  Select **Connect Org** again.

5.  In the pop-up window, enter the org’s admin username and password. If you don’t see the pop-up, temporarily disable your browser’s ad blocking software and try again.

6.  Select **Log In**, and then select **Allow**.

    This process creates a connected app to allow connections to the org. If you can't log in and select Allow, check if the Environment Hub org has a connected app called "Environment org". If you don't see this connected app, contact Salesforce Support.

## Next Steps

To disconnect an org, locate the record for the org in the Environments Hub tab, and select **Remove** from the dropdown menu on the far right.

Orgs removed from the Environment Hub aren’t deleted, so you can still access the org after you remove it.
