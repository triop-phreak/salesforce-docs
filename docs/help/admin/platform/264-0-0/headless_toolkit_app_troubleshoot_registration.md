---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 453b9b1991c008a835dcc8cdbf7315dc53ac6943cefd329d8b3797aa040a1388
title: Troubleshoot Registration and Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_troubleshoot_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_troubleshoot_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9007d8946f4ef6c5949d9ceab1ec6b4309966ffea3deb8d083986e26c967db19
description: Fix common problems when you set up your org and register a third-party agent in the Headless Toolkit App.
products:
  - Salesforce Platform
release: "264"
---
# Troubleshoot Registration and Setup

Fix common problems when you set up your org and register a third-party agent in the Headless Toolkit App.

## You Don't See the Manage Headless Toolkit Permission Set

**Cause:** In an existing org, the permission set can take 24 to 48 hours to appear after your first login. Salesforce upgrades the org before the permission set appears. Only orgs with a license for a supported edition get this upgrade. Orgs without a license for a supported edition, and existing scratch orgs, don’t get the upgrade.

**Resolution:** Wait 24 to 48 hours and check again. If you still don't see the permission set, contact Salesforce Support. If your org doesn’t have a license for a supported edition, or if it’s an existing scratch org, create an org that has one. If the permission set appears but you still don't see the app, see [You Don't See the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_troubleshoot_registration.htm&release=264.0.0&type=5).

## You Don't See the Headless Toolkit App

**Cause:** You don't have the `Manage Headless Toolkit` permission set.

**Resolution:** Ask an admin with the `Manage Users` user permission to assign it to you. See [Prepare Your Org for the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&release=264.0.0&type=5 "Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents."). If the permission set doesn't appear in your org, see [You Don't See the Manage Headless Toolkit Permission Set](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_troubleshoot_registration.htm&release=264.0.0&type=5).

## The App Doesn't Work in Your Org

**Cause:** Your org doesn't have Flex Credits or Digital Wallet.

**Resolution:** Confirm that your org has both. See [Prepare Your Org for the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&release=264.0.0&type=5 "Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents.").

## Your Third-Party Identity Provider Doesn't Appear as a Sign-In Option

**Cause:** You haven't connected your third-party provider.

**Resolution:** Connect your provider, and then return to registration. See [Step 8: Gather Your Third-Party Sign-In Details](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&release=264.0.0&type=5).

## Your Permission Set Isn't in the List

**Cause:** The permission set doesn't exist yet.

**Resolution:** Create the permission set first, and then register the agent. See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US).

## Your Scope Isn't in the List

**Cause:** You haven't created the scope yet.

**Resolution:** Create the scope in **Agent Access**, and then return to registration.

## Your Agent Can't Connect to Salesforce

**Cause:** You haven't added the agent's credentials to its tool as a Salesforce connection, or the credentials are wrong.

**Resolution:** Check that the Salesforce connection in your agent's tool uses the credentials from registration.

## Your Agent Works for a User Who Isn't Approved to Use It

**Cause:** Someone assigned the agent's permission set to the user by mistake.

**Resolution:** Remove the permission set from the user in **Agent Identity**.