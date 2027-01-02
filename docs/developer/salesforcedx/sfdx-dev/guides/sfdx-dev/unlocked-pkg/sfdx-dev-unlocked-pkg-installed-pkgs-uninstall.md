---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f936c604d4423b80466cfe581fd51d19b4636087192ac26d004b98152b6a6f07
title: Uninstall an Unlocked Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-installed-pkgs-uninstall.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-installed-pkgs-uninstall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4cc64314e4dae31f818185c5fd2a7221458ead69240002ee574916ea88863cf
products:
  - Salesforce Platform
---

# Uninstall an Unlocked Package

You can uninstall a package from an org using Salesforce CLI or from the Setup UI. When you uninstall unlocked packages, all components in the package, as well as any deprecated components previously associated with the package, are deleted from the org.

To use the CLI to uninstall a package from the target org, authorize the Dev Hub org and run this command.

```nolang
sf package uninstall --package "Expense Manager@2.3.0-5"
```

You can also uninstall a package from the web browser. Open the Salesforce org where you installed the package.

```nolang
sf org open -u me@my.org
```

Then uninstall the package.

1.  From Setup, enter `Installed Packages` in the Quick Find box, then select **Installed Packages**.
2.  Click **Uninstall** next to the package that you want to remove.
3.  Determine whether to save and export a copy of the package’s data, and then select the corresponding radio button.
4.  Select **Yes, I want to uninstall** and click **Uninstall**.

## Considerations on Uninstalling Packages

- If you’re uninstalling a package that includes a custom object, all components on that custom object are also deleted. Deleted items include custom fields, validation rules, custom buttons, and links, workflow rules, and approval processes.
- You can’t uninstall a package whenever a component not included in the uninstall references any component in the package. For example:

  - When an installed package includes any component on a standard object that another component references, Salesforce prevents you from uninstalling the package. An example is a package that includes a custom user field with a workflow rule that gets triggered when the value of that field is a specific value. Uninstalling the package would prevent your workflow from working.
  - When you’ve installed two unrelated packages that each include a custom object and one custom object component references a component in the other, you can’t uninstall the package. An example is if you install an expense report app that includes a custom user field and create a validation rule on another installed custom object that references that custom user field. However, uninstalling the expense report app prevents the validation rule from working.
  - When an installed folder contains components you added after installation, Salesforce prevents you from uninstalling the package.
  - When an installed letterhead is used for an email template you added after installation, Salesforce prevents you from uninstalling the package.
  - When an installed package includes a custom field that’s referenced by Einstein Prediction Builder or Case Classification, Salesforce prevents you from uninstalling the package. Before uninstalling the package, edit the prediction in Prediction Builder or Case Classification so that it no longer references the custom field.

- You can’t uninstall a package that removes all active business and person account record types. Activate at least one other business or person account record type, and try again.
- You can’t uninstall a package if a background job is updating a field added by the package, such as an update to a roll-up summary field. Wait until the background job finishes, and try again.
