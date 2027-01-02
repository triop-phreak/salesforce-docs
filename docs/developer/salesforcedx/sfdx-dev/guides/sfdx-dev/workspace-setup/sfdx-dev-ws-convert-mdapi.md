---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19702c79d6d18030a553503a84d336368ee3a404435dd50827857d6fe608c5fb
title: Convert Files in Metadata Format to Source Format
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/workspace-setup/sfdx-dev-ws-convert-mdapi.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-convert-mdapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a55dd18ad43cba47e6b18553a0a3595686b56892a8b18800deb03fd318797861
products:
  - Salesforce Platform
---

# Convert Files in Metadata Format to Source Format

If you already have a repo in which you’ve retrieved metadata from an org using the Metadata API directly, the files are in metadata format. You can convert these files into source format and add them to your Salesforce DX project. You can then deploy and retrieve them to and from your org using CLI commands and use source tracking to track changes.

The convert command ignores all files that start with a “dot,” such as .DS_Store. To exclude more files from the convert process, add a .forceignore file.

1.  Change to your Salesforce DX project directory.

2.  Convert the files from metadata format to source format with the `project convert mdapi` command. Let’s say your metadata-format files are in a directory called /Users/testing/mdapi_project.

    ```nolang
    sf project convert mdapi --root-dir /Users/testing/mdapi_project
    ```

    The `--root-dir` flag is the name of the directory that contains the metadata format files.

    The converted source is stored in the default package directory indicated in the sfdx-project.json file, typically named `force-app`. Use the `--output-dir` flag to put the converted files in a different package directory; the command creates the directory if it doesn’t exist.

3.  If the convert created a package directory in your project, add it to your sfdx-project.json file.

**See Also**

- [Salesforce DX Project Configuration](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-config.md)
