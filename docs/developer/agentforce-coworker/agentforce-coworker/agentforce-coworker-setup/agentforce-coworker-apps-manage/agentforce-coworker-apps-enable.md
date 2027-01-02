---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd32d6c7c1f9baf8c854b6c4c88d3abadcd4269d0e7ee45d79673c7a76d1d764
title: Enable the Agentforce Coworker Desktop and Mobile Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-setup/agentforce-coworker-apps-manage/agentforce-coworker-apps-enable.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-apps-enable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6b64a716da2ba195efcd9163f250a478f699662dcfd64e3cefbed97474a905a
products:
  - Agentforce
---
# Enable the Agentforce Coworker Desktop and Mobile Apps

Turn on Agentforce Coworker, turn on the desktop and mobile apps, and assign the matching permission sets. Only users you assign can use Agentforce Coworker on that surface.

| REQUIRED EDITIONS, LICENSES, PROFILE, AND PERMISSIONS              |                                                                    |
| :----------------------------------------------------------------- | :----------------------------------------------------------------- |
| Available in:                                                      | Enterprise, Unlimited, and Agentforce 1 Editions                   |
| To turn on Agentforce Coworker, enable the apps, and allow access: | Salesforce Admin Role and Agentforce Coworker Admin Permission Set |

**note:** If you don't see Desktop or Mobile controls on the Agentforce Coworker setup page, contact Salesforce Customer Support or your Salesforce account team.

## Step 1: Turn On Agentforce Coworker

If your org already turned on Agentforce Coworker, skip to the next section.

1. Go to the [Agentforce Coworker Setup page](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker-open-setup-page.md).
2. Click **Turn On**.
3. When the Turn on Agentforce Coworker window appears, select **Confirm**. The automated setup can take a few minutes.

For the full turn-on procedure, including editions and licenses, see [Turn On Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker-turn-on-infrastructure.md#turn-on-agentforce-coworker).

## Step 2: Turn On the Apps

1. From the Agentforce Coworker setup page, find **Manage Applications**.
2. Turn on **Agentforce Coworker Mobile**, **Desktop Application**, or both, based on where your users work.

The selected surfaces are then available in the org. Users don't see them until you assign access.

## Step 3: Assign Users Access to the Apps

Assign access in the Manage Users section of Agentforce Coworker Setup. Users need general Agentforce Coworker access and access to the app or apps they use. Users with only the desktop permission set can't use the mobile app, even if mobile is turned on. The reverse is also true.

1. In Agentforce Coworker Setup, find **Manage Users** and select **Manage**.
2. Assign access on these tabs:
   - **Agentforce Coworker User**: Assign this permission set to all users of the apps.
   - **Coworker Desktop Surface User**: Assign this permission set to desktop users.
   - **Coworker Mobile Surface User**: Assign this permission set to mobile users.
3. Save your changes.

For the general Agentforce Coworker permission sets and licenses, see [Add or Remove User Access in Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker-manage-user-access.md#add-or-remove-user-access-in-agentforce-coworker).

## Step 4: Install the Apps

1. To use the apps yourself, follow the steps to [install the Agentforce Coworker desktop and mobile apps](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-apps-install.md#install-the-agentforce-coworker-desktop-and-mobile-apps).
2. Then, share the installation instructions with the designated users in your org.
