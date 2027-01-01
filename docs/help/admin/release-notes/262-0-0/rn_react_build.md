---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e6577a8e599abd63b3e3f587dce6d4f7fd01f84f6c6ad22d149900748a31687
title: Develop React Apps with Salesforce Multi-Framework (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_react_build.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_react_build.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 275fe80702c454502f666cd54e18e0b3271167ba9c4b42838ca0e2143ff1f794
description: Build React apps on the Headless 360 platform using Salesforce Multi-Framework. Whether you prefer to code by hand or speed up development with Agentforce Vibes, now you can create, test, and deploy React apps for both consumers and enterprises. This feature, now generally available, includes some changes since the last release.
products:
  - Cross Cloud
release: "262"
---
# Develop React Apps with Salesforce Multi-Framework (Generally Available)

Build React apps on the Headless 360 platform using Salesforce Multi-Framework. Whether you prefer to code by hand or speed up development with Agentforce Vibes, now you can create, test, and deploy React apps for both consumers and enterprises. This feature, now generally available, includes some changes since the last release.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, Developer, and Partner Developer editions hosted on Hyperforce where English is the default language.

**When:** This feature is available starting June 3, 2026.

**Why:** Use Agentforce Vibes with Salesforce Multi-Framework to jump-start React app development with ready-to-use templates and sample apps. Add features including search, authentication, CMS images and branding, and the Agentforce Conversation Client. Or if you prefer to code by hand, you can use familiar Salesforce DX workflows, CLI commands, and project structures to manage React apps alongside other Salesforce metadata.

Since the previous release, we:

- Added support for production and developer orgs.
- Introduced the Salesforce app domain for internal React apps.
- Improved app management in Setup.
- Added app access control via user profiles and permission sets.
- Updated the way employee-facing apps are rendered in the App Launcher. Now, the CustomApplication metadata type combines with UIBundle to control app visibility.

**How:** Salesforce Multi-Framework is now automatically enabled for orgs. For internal React apps, such as apps for employees signing in with their Salesforce credentials, make sure that the Salesforce app domain is enabled. From Setup, in the Quick Find box, enter Salesforce Multi-Framework, and then select **React Development with Salesforce Multi-Framework**. If you see the **Enable Domain** button, click it and confirm your change. If not, the domain is already enabled.

For previous beta participants, the metadata required for an internal, employee-facing React app has changed. Previously, only the UIBundle metadata type was required and you set the `target` field to `AppLauncher` to make the app appear in the App Launcher. Now, you must:

- Set the value of the UIBundle's `target` field to the new `CustomApplication` value instead.
- Include a CustomApplication metadata type and set the new `uiBundle` field to reference your app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note As part of this generally available release, Salesforce Multi-Framework is available only on orgs hosted on Hyperforce. To confirm, in the Quick Find box, enter Company Information, and then select **Company Information**. In the Organization Detail section, if the instance name has a three-letter prefix followed by a number, such as abc123, your org is on Hyperforce.

#### See Also

- [_Salesforce Multi-Framework Developer Guide_: Configure Your Org for React App Development](https://developer.salesforce.com/docs/platform/multiframework/guide/reactdev-setup.html)