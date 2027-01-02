---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f93acfe7abb21497f53cf0bfc05f7ee0b66bc5e34c884417f90abe283f8f3ec7
title: CLI Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/clean-rooms-implementation/guides/post-package/cli-reference/cr-cli-reference.md
canonical_url: https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/cr-cli-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c5497b76aac6c41533d7ddf0d643ecc2b6bf27cfc039e186a43f6a259107940
products:
  - Data 360
---
# CLI Reference

Use these commands to navigate the project, manage org authentication, inspect package information, and resolve common errors.

## Navigate Project Directories

```bash
# Check where you are
pwd
# Find your project folder if you've lost track
ls ~
# Go to your project folder
cd MyDataKitPackage
# List files in the current directory
ls
# See all retrieved files in your project
find data-kit -type f
```

## Manage Orgs

```bash
# See all authenticated orgs
sf org list auth
# Log in to an org
sf org login web --alias builder-org
sf org login web --alias packaging-org
sf org login web --alias test-org
# Check details of an org
sf org display --target-org builder-org
```

## Find Your Namespace

```bash
sf data query \
  --query "SELECT NamespacePrefix FROM Organization" \
  --target-org builder-org
```

## View Package Information

```bash
# List packages, including package names and 0Ho IDs
sf package list --target-dev-hub packaging-org
# List package versions
sf package version list \
  --packages "Your Package Name" \
  --target-dev-hub packaging-org
```

## View the Project Configuration

```bash
cat sfdx-project.json
```

## Retrieve Metadata Again

For an existing package, use the first-time retrieval procedure in [Download the Data Kit Manifest and Retrieve Metadata](https://developer.salesforce.com/docs/data/clean-rooms-implementation/create-the-managed-package-for-the-data-kit/cr-create-the-managed-package-for-the-data-kit.md#download-the-data-kit-manifest-and-retrieve-metadata), or the update procedure in [Create a Future Package Version](https://developer.salesforce.com/docs/data/clean-rooms-implementation/release-updates-to-the-collaboration-package/cr-release-updates-to-the-collaboration-package.md#create-a-future-package-version). Always start from a committed source and a fresh manifest, so removed metadata doesn't remain in the `data-kit`.

## Create a Package Version

```bash
sf package version create \
  --package "Your Package Name" \
  --target-dev-hub packaging-org \
  --installation-key-bypass \
  --definition-file config/project-scratch-def.json \
  --code-coverage \
  --wait 45
```

## Reconstruct an Installation URL

Replace `04tREPLACE_WITH_ACTUAL_ID` with the Subscriber Package Version ID that you created.

```bash
SUBSCRIBER_PACKAGE_VERSION_ID='04tREPLACE_WITH_ACTUAL_ID'
printf 'https://login.salesforce.com/packaging/installPackage.apexp?p0=%s' \
  "$SUBSCRIBER_PACKAGE_VERSION_ID"
```

## Troubleshoot Common Errors

| **Error** | **Resolution** |
| --- | --- |
| `command not found: sf` | Restart the terminal, and then run `command -v sf` and `sf --version`. If `sf` is still unavailable, repair or reinstall Salesforce CLI. |
| `org not found` | Run `sf org login web --alias REPLACE_WITH_ALIAS`. |
| `RequiresProjectError` | Change to your project folder with `cd <your-project-directory>`, and verify the contents with `ls`. |
| `MissingPackageDirectoryError` | Confirm that `sfdx-project.json` contains `"path": "data-kit"`, run `mkdir -p data-kit`, and try again. |
| `The specified namespace isn’t owned by the Dev Hub` | Link the Namespace in the packaging org. See [Link the Namespace to the Dev Hub](https://developer.salesforce.com/docs/data/clean-rooms-implementation/set-up-developer-tooling/cr-set-up-developer-tooling.md#link-the-namespace-to-the-dev-hub). |
| Nothing retrieved in [Download the Data Kit Manifest and Retrieve Metadata](https://developer.salesforce.com/docs/data/clean-rooms-implementation/create-the-managed-package-for-the-data-kit/cr-create-the-managed-package-for-the-data-kit.md#download-the-data-kit-manifest-and-retrieve-metadata) | Download a fresh manifest from the data kit, and save it as `manifest/data-kit-package.xml`. Confirm that you saved the clean room package, data kit, and publishing sequence. Retrieve the metadata again, and verify the files in the `data-kit`. |
| Deployment fails in the test org | Confirm that Data 360 is active and that you saved the publishing sequence. |
| Removed metadata appears in a future package version | Start from a committed source. Replace the `data-kit` directory, retrieve with a fresh manifest, and review additions and deletions before you create another version. |
