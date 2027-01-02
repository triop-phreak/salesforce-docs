---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0541bb484a79ce9190e14fb7ff1a9770947ed0e3df2abe75aed03af5caae8342
title: Create the Managed Package for the Data Kit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/clean-rooms-implementation/guides/post-package/create-the-managed-package-for-the-data-kit/cr-create-the-managed-package-for-the-data-kit.md
canonical_url: https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/cr-create-the-managed-package-for-the-data-kit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6714887fdee76efcaaa9c246cd6f101e467af13a034b40390454809b6a7cc647
products:
  - Data 360
---
# Create the Managed Package for the Data Kit

Prepare the project source for your data kit.

See also: [Workflow for Data 360 Second-Generation Managed Packages.](https://developer.salesforce.com/docs/data/data-cloud-dev/guide/data-cloud-2gp-workflow.html)

**REQUIRED EDITIONS**

Available in: Enterprise Edition. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

| User Permissions Needed        |                                                             |
| ------------------------------ | ----------------------------------------------------------- |
| To create the managed package: | System Administrator or Data Cloud Architect Permission Set |

## Set Up the Project Directory

1. Create an empty local directory for the data kit project files. To use a different directory name, replace `MyDataKitPackage` in the `PROJECT_DIR` value. If the script stops with a `STOP` error, check whether a directory from a previous test run still exists. Delete the old directory (`trash MyDataKitPackage`), or choose a different name and run the script again.

   ```bash
   PROJECT_DIR='MyDataKitPackage'
   if [ -e "$PROJECT_DIR" ]; then
     printf 'STOP: %s already exists. Use a new empty directory or review the existing project.' \
       "$PROJECT_DIR" >&2
     exit 1
   fi
   mkdir "$PROJECT_DIR"
   cd "$PROJECT_DIR"
   ```

   The command produces no output when it succeeds.

2. Verify your location.

   ```bash
   pwd
   ```

The output ends with the directory name that you chose, such as this path.

```text
/path/to/MyDataKitPackage
```

## Create the Project Configuration File

Create the configuration file that identifies the package source directory, namespace, and version information. Salesforce CLI reads this file for every package command.

Run these steps in the project directory that you created in [Set Up the Project Directory](#set-up-the-project-directory).

1. Confirm that `sfdx-project.json` doesn't exist.

   ```bash
   if [ -e sfdx-project.json ]; then
     printf '%s' \
       'STOP: sfdx-project.json already exists. Review it instead of overwriting it.' >&2
     exit 1
   fi
   ```

   If the command stops and the existing file contains your namespace and `"path": "data-kit"`, skip to the verification step in this task.

2. In the builder org, go to Setup, Packaging, and then Package Manager. Note the value next to Namespace Prefix.
3. Create `sfdx-project.json`.

   ```bash
   cat > sfdx-project.json << 'EOF'
   {
     "packageDirectories": [
       {
         "path": "data-kit",
         "default": true,
         "versionName": "Version 1.0",
         "versionNumber": "1.0.0.NEXT"
       }
     ],
     "namespace": "YOUR_NAMESPACE_HERE",
     "sfdcLoginUrl": "https://login.salesforce.com",
     "sourceApiVersion": "67.0"
   }
   EOF
   ```

   No output means that the command created the file.

4. Replace `your_namespace` in this command with your namespace prefix, and then run it.

   ```bash
   sed -i.bak 's/YOUR_NAMESPACE_HERE/your_namespace/' sfdx-project.json
   rm sfdx-project.json.bak
   ```

5. Verify the completed file.

   ```bash
   cat sfdx-project.json
   ```

6. Confirm these values.
   - `path` is `data-kit`.
   - `namespace` contains your namespace, not `YOUR_NAMESPACE_HERE`.
   - `versionName` is `Version 1.0`.
   - `versionNumber` is `1.0.0.NEXT`.
   - `sfdcLoginUrl` is `https://login.salesforce.com`.
   - `sourceApiVersion` is `67.0`.

Stop if `YOUR_NAMESPACE_HERE` remains in the file. Run the replacement command again, and replace `your_namespace` with your namespace prefix. The `data-kit` directory is the package boundary. It contains only metadata for this managed package.

## Create the Project Directories

Create the directories that store the package source, the scratch org definition, and the data kit manifest.

Run these steps in your project directory, which contains `sfdx-project.json`.

1. Enter this command. The command produces no output when it succeeds.

   ```bash
   mkdir -p data-kit config manifest
   ```

2. Verify the directory contents.

   ```bash
   ls
   ```

3. Confirm that the output includes all four items. If an item is missing, run the `mkdir` command again.

   ```text
   config
   data-kit
   manifest
   sfdx-project.json
   ```

## Create the Scratch Org Definition

Create the definition file that turns on Data 360 in the temporary build org. A scratch org is a temporary Salesforce org. Salesforce uses it to build the package version. The scratch org doesn't replace your builder, packaging, or test orgs.

Run these steps in your project directory, which contains `sfdx-project.json`.

1. Confirm that the file doesn't already exist.

   ```bash
   if [ -e config/project-scratch-def.json ]; then
     printf '%s' \
       'STOP: config/project-scratch-def.json already exists. Review it instead of overwriting it.' >&2
     exit 1
   fi
   ```

2. Create the definition file. No output means that the file was created.

   ```bash
   cat > config/project-scratch-def.json << 'EOF'
   {
     "edition": "Developer",
     "features": ["CustomerDataPlatform"],
     "settings": {
       "customerDataPlatformSettings": {
         "enableCustomerDataPlatform": true
       }
     }
   }
   EOF
   ```

3. Verify the file.

   ```bash
   cat config/project-scratch-def.json
   ```

4. Confirm that `CustomerDataPlatform` appears in the features list.

## Download the Data Kit Manifest and Retrieve Metadata

Download the data kit manifest from the builder org. Then use it to retrieve the data kit metadata into your local project. This task copies the data kit from the org into local files, and those files become the package source.

1. Confirm that you are in the project directory.

   ```bash
   pwd
   ```

   The output ends in `MyDataKitPackage`, or the directory name that you chose. If it doesn't, run `cd MyDataKitPackage` (or your directory name) before you continue.

2. Confirm that the manifest directory exists. You created this directory in [Create the Project Directories](#create-the-project-directories).

   ```bash
   ls manifest/
   ```

3. If the directory is missing, run `mkdir -p manifest`.
4. In the builder org, go to Data Cloud Setup, Developer Tools, and then Data Kits. Open the data kit that you’re packaging.
5. Select the arrow next to **Publish**, and select **Download Manifest**. Note the XML filename and its location. The browser usually saves it in `~/Downloads/`.
6. Move and rename the downloaded file. Replace `<downloaded-filename>` with the filename that your browser used.

   ```bash
   mv ~/Downloads/<downloaded-filename>.xml manifest/data-kit-package.xml
   ```

7. Verify that the file is in the manifest directory.

   ```bash
   ls manifest/
   ```

8. Confirm that `data-kit-package.xml` appears.
9. Retrieve the metadata.

   ```bash
   sf project retrieve start \
     --target-org builder-org \
     --manifest manifest/data-kit-package.xml
   ```

A successful retrieve lists metadata components, such as `DataPackageKitDefinition`, `DataKitObjectTemplate`, or `DataPackageKitObject`. If the command reports no components or an error, confirm that the manifest isn't empty. Then run `sf org list auth` to confirm the builder org alias.

## Save the Package Source in Version Control

Save the project configuration, manifest, and retrieved source in version control before you create a package version. If a package version fails, this step gives you a clean and reviewable baseline to rebuild from.

Run these steps in your project directory, which contains `sfdx-project.json`.

1. Confirm that Git is installed.

   ```bash
   git --version
   ```

   The command returns a version number. If it doesn't, install Git from [git-scm.com](https://git-scm.com).

2. Initialize the repository if the project isn't tracked already.

   ```bash
   git init
   git branch -m main
   ```

3. Stage the project files.

   ```bash
   git add \
     sfdx-project.json \
     config/project-scratch-def.json \
     manifest/data-kit-package.xml \
     data-kit/
   ```

4. Commit the files.

   ```bash
   git commit -m "Initial Data Kit package source"
   ```

5. Confirm that the working tree is clean.

   ```bash
   git status --short
   ```

No output means that Git committed all files. If the command lists files, resolve them before you continue. If your organization uses a different version-control system, complete the equivalent stage, review, and commit operations.
