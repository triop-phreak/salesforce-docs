---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffde566d21d38d15b10eff9381d07885a62be8e115fe69b9afc53edee451f39f
title: Create the Package and Package Version
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/clean-rooms-implementation/guides/post-package/create-the-managed-package-for-the-data-kit/cr-create-the-package-and-package-version.md
canonical_url: https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/cr-create-the-package-and-package-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42791f22068385e8b43bb64e988502ded80a4541d9275ec47d82b5d0d784fba5
products:
  - Data 360
---
# Create the Package and Package Version

Create the managed package, create a package version, and promote the version.

The managed package is the container that you create. Each package version is an installable build of that container. You create a version for every update.

**REQUIRED EDITIONS**

Available in: Enterprise Edition. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

| User Permissions Needed      |                                                             |
| ---------------------------- | ----------------------------------------------------------- |
| To create a package version: | System Administrator or Data Cloud Architect Permission Set |

## Create the Managed Package

Create the managed package in the packaging org, and record its `0Ho` package ID. The package is the container that owns every version of your data kit.

Run these steps in your project directory, which contains `sfdx-project.json`.

**important:** Creating the managed package is a one-time activity. Future releases are versions of the same `0Ho` package. Replace `Your Package Name` with a stable, customer-facing package name.

1. Run this command against the packaging org, which is the permanent Dev Hub and managed package owner. Don't substitute the builder org.

   ```bash
   sf package create \
     --name "Your Package Name" \
     --package-type Managed \
     --path data-kit \
     --target-dev-hub packaging-org
   ```

   The command returns a package ID similar to this output.

   ```text
   Ids
   NAME        VALUE
   Package Id  0Ho3t000000blabXXX
   ```

   The CLI adds a `packageAliases` entry to `sfdx-project.json`.

   ```json
   "packageAliases": {
     "Your Package Name": "0Ho..."
   }
   ```

2. Confirm that the alias name matches the name that you used and that the value starts with `0Ho`.
3. Save the reviewed change in version control before you create a package version.
4. Record the package ID in the tracker.

Package creation and version creation return different identifiers.

| **Identifier** | **Meaning** | **Used for** |
| --- | --- | --- |
| 0Ho | Package ID | Identifies the managed package. |
| 08c | Package-version creation request ID | Tracks the package-version build request. |
| 04t | Subscriber Package Version ID | Installs, tests, promotes, and submits the completed version. |

If `sf package version create` fails with a dependency error, contact your D360 Ecosystem Team. The team provides the approved SSOT package version ID to add as a dependency in `sfdx-project.json`.

## Create a Version of the Managed Package

Create an installable subscriber package version of the managed package. A package version is a numbered build of the package that you install, test, and submit.

Run these steps in your project directory, which contains `sfdx-project.json`.

**note:** Replace `Your Package Name` with the package name that you used in [Create the Managed Package](#create-the-managed-package).

```bash
sf package version create \
  --package "Your Package Name" \
  --target-dev-hub packaging-org \
  --installation-key-bypass \
  --definition-file config/project-scratch-def.json \
  --code-coverage \
  --wait 45
```

If the package contains no Apex classes, `--code-coverage` reports 100% coverage. This result is expected.

The command returns these identifiers.

```text
Successfully created the package version [08c...].
Subscriber Package Version Id: 04t...
Package Installation URL:
https://login.salesforce.com/packaging/installPackage.apexp?p0=04t...
```

Record the `08c` and `04t` IDs and the installation URL in the tracker. Use `08c` only to monitor the package-version creation request. Use `04t` to install, test, promote, and submit the package version.

If package creation doesn't finish during the wait period, run this command with the actual `08c` ID.

```bash
sf package version create report \
  --package-create-request-id 08cREPLACE_WITH_ACTUAL_ID \
  --target-dev-hub packaging-org
```

Continue only after the request succeeds and returns a `04t` ID. Review `sfdx-project.json`. If the CLI adds the `04t` package version alias, save the reviewed change in version control. Otherwise, record the `04t` in the tracker and use the `04t` ID directly.

## Promote the Package Version

Promote the reviewed subscriber package version to released status.

**important:** Promotion is irreversible. Review and promote the intended `04t` version once. Then install and validate that same version in the test org. If testing fails, create a corrected package version. Don't submit or distribute the failed `04t`.

1. Set the subscriber package version ID variable. Replace the placeholder with the `04t` value that you recorded when you created the package version.

   ```bash
   SUBSCRIBER_PACKAGE_VERSION_ID='04tREPLACE_WITH_ACTUAL_ID'
   ```

   No output means that the shell set the variable.

2. Confirm that the value starts with `04t`.

   ```bash
   case "$SUBSCRIBER_PACKAGE_VERSION_ID" in
     04t*) ;;
     *)
       printf '%s' \
         'STOP: expected a Subscriber Package Version ID beginning with 04t.' >&2
       exit 1
       ;;
   esac
   ```

   No output means that the ID format is valid.

3. Review the package version.

   ```bash
   sf package version report \
     --package "$SUBSCRIBER_PACKAGE_VERSION_ID" \
     --target-dev-hub packaging-org \
     --verbose
   ```

4. Confirm that the Name, Version, and Released fields match your intent. Released is `false` before promotion.
5. Promote the version.

   ```bash
   sf package version promote \
     --package "$SUBSCRIBER_PACKAGE_VERSION_ID" \
     --target-dev-hub packaging-org \
     --no-prompt
   ```

For future releases, use the update procedure in [Release Updates to the Collaboration Package](https://developer.salesforce.com/docs/data/clean-rooms-implementation/release-updates-to-the-collaboration-package/cr-release-updates-to-the-collaboration-package.md).

You're done when the tracker lists the `0Ho`, `08c`, and `04t` IDs and the installation URL, and the version report shows Released as `true`.
