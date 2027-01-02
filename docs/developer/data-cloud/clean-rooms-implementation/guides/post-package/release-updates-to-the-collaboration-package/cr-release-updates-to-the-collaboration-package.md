---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a649edb4c7545557e52032d2d59dac22da2716d150ddd4266e2a2bd7074a2a6
title: Release Updates to the Collaboration Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/clean-rooms-implementation/guides/post-package/release-updates-to-the-collaboration-package/cr-release-updates-to-the-collaboration-package.md
canonical_url: https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/cr-release-updates-to-the-collaboration-package.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8df9754ee35a978c779116417391949006f8255b4344ebeec5e5fc70a4e76226
products:
  - Data 360
---
# Release Updates to the Collaboration Package

Create, validate, and submit a new version of the collaboration package when you update an approved data kit. Every update is a new version of the existing package.

**important:** Use this procedure for every update after the first package version. Don't run `sf package create` again.

**note:** If you use a version-control system other than Git, perform the equivalent clean-state, source-replacement, review, and restore operations.

**REQUIRED EDITIONS**

Available in: Enterprise Edition. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To release updates:     | System Administrator or Data Cloud Architect Permission Set |

## Create a Future Package Version

1. Update the data kit in the builder org.
2. Save the publishing sequence.
3. Download a fresh manifest.
4. Confirm that you committed the current source.

   ```bash
   git status --short
   ```

   The command returns no output. If it lists files, stop. Commit or resolve the existing changes first.

5. Save the fresh manifest as `manifest/data-kit-package.xml`.
6. Remove the previous package source, and recreate the directory. This step makes sure that removed metadata doesn't remain in the next version.

   ```bash
   git rm -r data-kit
   mkdir data-kit
   ```

7. Retrieve the current data kit metadata.

   ```bash
   sf project retrieve start \
     --target-org builder-org \
     --manifest manifest/data-kit-package.xml
   ```

8. Stage the retrieved source and manifest.

   ```bash
   git add data-kit manifest/data-kit-package.xml
   ```

9. Review additions, modifications, and deletions.

   ```bash
   git status --short
   ```

Deleted files identify metadata that was part of the previous package version but isn't in the current data kit. If retrieval fails, restore the previous package source and manifest.

```bash
git restore --source=HEAD --staged --worktree \
  data-kit manifest/data-kit-package.xml
```

Don't continue until the retrieval succeeds and you review the changes.

## Update the Package Version Number

Open `sfdx-project.json`. Find the `packageDirectories` entry whose `path` is `data-kit`. For the next minor release after 1.0.0, use this entry.

```json
{
  "path": "data-kit",
  "default": true,
  "package": "Your Package Name",
  "versionName": "Version 1.1",
  "versionNumber": "1.1.0.NEXT",
  "ancestorVersion": "HIGHEST"
}
```

- Use the package name that's in `sfdx-project.json`. Don't create a package name or `0Ho` package ID.
- Use `1.1.0.NEXT` for the next minor release or `2.0.0.NEXT` for the next major release.
- After the first released version, `"ancestorVersion": "HIGHEST"` sets the highest released version as the upgrade ancestor. The ancestor is the version that customers upgrade from.
- Keep the namespace, `sfdcLoginUrl`, `sourceApiVersion`, `packageAliases`, and approved dependencies unchanged.

## Review and Commit

Before you create the package version, confirm these items.

- The fresh manifest is saved at `manifest/data-kit-package.xml`.
- `data-kit` contains only the current data kit metadata.
- You reviewed additions, modifications, and deletions.
- `versionNumber` identifies the intended release.
- `ancestorVersion` is `HIGHEST`.
- The package still references the existing `0Ho`.
Commit the reviewed manifest, package source, and project configuration through your approved version-control process.

## Create, Test, and Submit the Version

1. Create the package version, and record the `08c` and `04t` IDs. See [Create a Version of the Managed Package](https://developer.salesforce.com/docs/data/clean-rooms-implementation/create-the-managed-package-for-the-data-kit/cr-create-the-package-and-package-version.md#create-a-version-of-the-managed-package).
2. Review and promote the selected `04t`. See [Promote the Package Version](https://developer.salesforce.com/docs/data/clean-rooms-implementation/create-the-managed-package-for-the-data-kit/cr-create-the-package-and-package-version.md#promote-the-package-version).
3. Install and test that exact `04t`. See [Test Your Data Kit](https://developer.salesforce.com/docs/data/clean-rooms-implementation/test-your-data-kit/cr-test-your-data-kit.md).
4. Submit that exact, successfully tested `04t`. See [Submit to DCN for Security Assessment](https://developer.salesforce.com/docs/data/clean-rooms-implementation/submit-to-dcn-for-security-assessment/cr-submit-to-dcn-for-security-assessment.md).

If testing fails, don't submit that `04t`. Correct the source, and create a package version.

You're done when the partner portal shows approval for the new `04t`.
