---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7636984a7217e1dfdd54ca2339bca37327a5342e9d7326b99f8c0f3ef7097927
title: Setting Package Versions for Apex Classes and Triggers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/classes/apex-classes-version-settings-packages.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-version-settings-packages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c90a60f6d20e9198c3548186be895ee4c49e875b4ca4c2143084d94193833e8
products:
  - Salesforce Platform
---

# Setting Package Versions for Apex Classes and Triggers

As a managed package subscriber, you can specify which package version that your managed Apex classes and triggers use.

**note:** In Summer ’25 and later, package subscribers can use version settings to specify the version of a migrated second-generation managed package (2GP) that an Apex class or trigger depends on. This functionality is already available to first-generation managed packages (1GP), but isn’t yet supported in 2GP packages that weren’t converted from a 1GP package. See [Apex Version Settings in Migrated Second-Generation Managed Packages (2GP)](https://help.salesforce.com/s/articleView?id=005101483&type=1).

To configure the package version settings for a class or trigger:

1.  From Setup, enter `Apex Classes` or `Apex Triggers` in the Quick Find box, and then select **Apex Classes** or **Apex Triggers**.

2.  From the list, click **Edit** for the Apex class or trigger that you want to configure.

3.  Click the **Version Settings** tab.

4.  From the Version dropdown for the managed package, select the desired version referenced by the class or trigger.

    The class or trigger continues to use this version even if you install later versions of the managed package, unless you manually update the version setting.

5.  Click **Save**.

When working with package version settings, keep these considerations in mind.

- By default, an Apex class or trigger that references a managed package is associated with the version of the package installed when that class or trigger was last saved or deployed.
- If a class or trigger references a managed package, you can’t remove the package’s version settings for that class or trigger. To find where the class or trigger references a managed package, on the class or trigger’s Detail page, click **Show Dependencies**.

**tip:** You can also set the package version for an Apex class or trigger through metadata deployments or with API requests. See [Set Package Versions for Apex Classes and Triggers](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-subscriber-version.md).

**See Also**

- [Use Apex Referenced by Managed Packages](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-subscriber-intro.md)
