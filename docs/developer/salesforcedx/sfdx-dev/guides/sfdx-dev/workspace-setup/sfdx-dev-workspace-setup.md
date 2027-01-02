---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a93d3ab336774ced2b68a5778403fbecd7c8b850a4cfb22ccacafbc93ed66c7
title: Project Setup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/workspace-setup/sfdx-dev-workspace-setup.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-workspace-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d24ca1a2bfd592b13bfe42e40b86f3dcc7ea7a3379be21b6708fdbdfd2212bd6
products:
  - Salesforce Platform
---

# Project Setup

A Salesforce DX project provides a project structure for your org’s metadata (code and configuration), org templates, sample data, and all your team’s tests. To bring consistency to your team’s development processes, store these items in a source control system (SCS). Retrieve the contents of your team’s repository when you’re ready to develop a new feature.

What makes a project a Salesforce DX project? It includes an sfdx-project.json file, which defines the project’s configuration. This .json file includes connected app information for Salesforce CLI, in which directories project files are located, packaging directory structure for 2GP packages, and which API version you want to use, if not the latest.

You have different options to create a Salesforce DX project depending on how you want to begin. You can use your preferred SCS. Most of our examples use Git.

|                                                                                                                                                                      |                                                                                                   |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Use the [Sample Repository on GitHub](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ws_clone_repo.htm)                           | Explore the features of Salesforce DX using one of our sample repos and your own SCS and toolset. |
| [Create a Salesforce DX Project from Existing Source](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ws_create_from_existing.htm) | Start with an existing Salesforce app to create a Salesforce DX project.                          |
| [Create a Salesforce DX Project](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ws_create_new.htm)                                | Create an app on the Salesforce Platform using a Salesforce DX project.                           |

- **[Sample Repository on GitHub](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-clone-repo.md)**


    To get started quickly, see the `dreamhouse-lwc` GitHub repo. This standalone application contains an example DX project with multiple Apex classes, Aura components, custom objects, sample data, and Apex tests.

- **[Create a Salesforce DX Project](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-create-new.md)**


    A Salesforce DX project has a specific structure and a configuration file that identifies the directory as a Salesforce DX project.

- **[Salesforce DX Project Structure and Source Format](https://developer.salesforce.com/docs/platform/sfdx-dev/scratch-orgs/sfdx-dev-source-file-format.md)**


    A Salesforce DX project has a specific project structure and source format. Source format uses a different set of files and file extensions from what Metadata API uses. When you retrieve metadata from the org with the `project retrieve start` command, Salesforce CLI stores it in source format in your project. When you deploy metadata, Salesforce CLI converts it into the format that Metadata API requires.

- **[How to Exclude Source When Syncing](https://developer.salesforce.com/docs/platform/sfdx-dev/scratch-orgs/sfdx-dev-exclude-source.md)**


    When syncing metadata between your local file system and a target org, you often have source files you want to exclude. Similarly, you often want to exclude certain files when converting source to Salesforce DX source format. In both cases, you can exclude individual files or all files in a specific directory with a `.forceignore` file.

- **[Create a Salesforce DX Project from Existing Source](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-create-from-existing.md)**


    If you’re a Salesforce developer, partner, or ISV, you likely have existing source in a managed package in your packaging org or application source in your sandbox or production org. Before you begin using Salesforce DX, retrieve the existing source into a Salesforce DX project.

- **[Convert Files in Metadata Format to Source Format](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-convert-mdapi.md)**


    If you already have a repo in which you’ve retrieved metadata from an org using the Metadata API directly, the files are in metadata format. You can convert these files into source format and add them to your Salesforce DX project. You can then deploy and retrieve them to and from your org using CLI commands and use source tracking to track changes.

- **[Salesforce DX Usernames and Orgs](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-cli-usernames-orgs.md)**


    Many Salesforce CLI commands connect to an org to complete their task. For example, the `org create scratch` command, which creates a scratch org, connects to a Dev Hub org. The `project deploy start` and `project retrieve start` commands synchronize source code between your project and an org. In each case, the CLI command requires a username to determine which org to connect to. Usernames are unique within the entire Salesforce ecosystem and are associated with just one org.

- **[Link a Namespace to a Dev Hub Org](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-reg-namespace.md)**


    To use a namespace with a scratch org, you must link the Developer Edition org where the namespace is registered to a Dev Hub org.

- **[Salesforce DX Project Configuration](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-config.md)**


    The project configuration file sfdx-project.json indicates that the directory is a Salesforce DX project. The configuration file contains project information and facilitates the authorization of orgs and the creation of second-generation packages. It also tells Salesforce CLI where to put files when syncing between the project and org.

- **[Multiple Package Directories](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-mpd.md)**


    When you create your Salesforce DX project, we recommend that you organize your metadata into logical groupings by creating multiple package directories locally. You then define these directories in your `sfdx-project.json` file. You can group similar code and source files for an application or customization to better organize your team’s repository. Later, if you decide to use unlocked or second-generation managed packages (2GP), these directories correspond to the actual unlocked or 2GP packages.

- **[Replace Strings in Code Before Deploying or Packaging](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-string-replace.md#replace-strings-in-code-before-deploying-or-packaging)**


    Automatically replace strings in your metadata source files with specific values right before you deploy the files to an org or create a package version.
