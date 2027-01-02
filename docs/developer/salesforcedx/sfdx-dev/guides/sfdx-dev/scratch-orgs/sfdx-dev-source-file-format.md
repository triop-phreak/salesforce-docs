---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70a1ac86e47615ccdfc24c805992142532ca0650d4e2e81459dbddb9c82ffb3e
title: Salesforce DX Project Structure and Source Format
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/sfdx-dev-source-file-format.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-source-file-format.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f84aa549900275abde3cf547bfeb2552c5d649a76165bc2f7eef81c1dbcc533
products:
  - Salesforce Platform
---

# Salesforce DX Project Structure and Source Format

A Salesforce DX project has a specific project structure and source format. Source format uses a different set of files and file extensions from what Metadata API uses. When you retrieve metadata from the org with the `project retrieve start` command, Salesforce CLI stores it in source format in your project. When you deploy metadata, Salesforce CLI converts it into the format that Metadata API requires.

## Source Transformation

It’s not uncommon for metadata formatted source to be very large, making it difficult to find what you want. If you work on a team with other developers who update the same metadata at the same time, you have to deal with merging multiple updates to the file. If you’re thinking that there has to be a better way, you’re right.

Before, all custom objects and object translations were stored in one large metadata file.

![before: custom objects and custom object translation in one big metadata file](https://developer.salesforce.com/media/sfdx-dev/source_before.png)

We solve this problem by providing a new source shape that breaks down, or _decomposes_, these large source files to make them more digestible and easier to manage with a version control system. It’s called source format. Source format makes it much easier to find what you want to change or update. And you're less likely to overwrite a team member's change if it's decomposed.

A Salesforce DX project decomposes custom objects and custom object translations into intuitive subdirectories by default. If you want, you can also specify that other metadata types, such as permission sets and custom labels, are decomposed.

See [Decomposed Metadata Types](https://developer.salesforce.com/docs/platform/sfdx-dev/workspace-setup/sfdx-dev-ws-decomposed-md-types.md) for details on how we decompose custom objects and custom object translations and how to configure more metadata types to be similarly decomposed.

![after: custom objects and custom object translations transformed into smaller bits](https://developer.salesforce.com/media/sfdx-dev/source_after.png)

## Static Resources

Static resources must reside in the `/main/default/staticresources directory`. The `project deploy` and `project retrieve` commands support auto-expanding or compressing archive MIME types within your project. These behaviors support both the `.zip` and `.jar` MIME types. This way, the source files are more easily integrated in your Salesforce DX project and version control system.

For example, if you upload a static resource archive through the scratch org’s Setup UI, the `project retrieve start` command expands it into its directory structure within the project. To mimic this process from the file system, add the directory structure to compress directly into the static resources directory root, then create the associated `.resource-meta.xml` file. If an archive exists as a single file in your project, it’s always treated as a single file and not expanded.

This example illustrates how different types of static resources are stored in your local project. You can see an expanded `.zip` archive called `expandedzippedresource` and its related `.resource-meta.xml` file. You also see a couple `.jpg` files being stored with their MIME type, and a single file being stored with the legacy `.resource` extension

![static resources reside in staticresources folder](https://developer.salesforce.com/media/sfdx-dev/sfdx_staticresources.png)

See [Salefsorce Help: Static Resources](https://help.salesforce.com/s/articleView?id=platform.pages_static_resources.htm&type=5) for more information.

## File Extensions

When you convert existing metadata format to source format, we create an XML file for each bit. All files that contain XML markup now have an `.xml` extension so that your XML editor recognizes them as XML files and you can look at them. To sync your local projects and scratch orgs, Salesforce DX projects use a particular directory structure for custom objects, custom object translations, Lightning web components, Aura components, and documents.

For example, if you had an object called Case, source format provides an XML version called `Case.object-meta.xml`. If you have an app called DreamHouse, we create a file called `DreamHouse.app-meta.xml`. You get the idea.

Traditionally, static resources are stored on the file system as binary objects with a `.resource` extension. Source format handles static resources differently by supporting content MIME types. For example, `.gif` files are stored as a `.gif` instead of `.resource`. By storing files with their MIME extensions, you can manage and edit your files using the associated editor on your system.

You can have a combination of existing static resources with their `.resource` extension, and newly created static resources with their MIME content extensions. Existing static resources with `.resource` extensions keep that extension, but any new static resources show up in your project with their MIME type extensions. We allow `.resource` files to support the transition for existing customers. Although you get this additional flexibility, we recommend storing your files with their MIME extensions.

## Aura Components

Aura bundles and components must reside in a directory named aura under the `PACKAGE_DIRECTORY` directory.

![Screenshot of aura directory in a Salesforce DX project.](https://developer.salesforce.com/media/sfdx-dev/sdd_aura_folder.png)

## Lightning Web Components

Lightning web components must reside in a directory named `lwc` under the `PACKAGE_DIRECTORY` directory.

![Screenshot of LWC directory in a Salesforce DX project.](https://developer.salesforce.com/media/sfdx-dev/sfdx_lwc.png)

## ExperienceBundle and DigitalExperienceBundle for Experience Cloud Sites

The ExperienceBundle metadata type represents an Aura or an LWR site, and must reside in a directory named experiences under the `PACKAGE_DIRECTORY` directory. The `experiences` directory contains a folder for each Aura or LWR site in your org.

The DigitalExperiencBundle metadata type represents an enhanced LWR site, and must reside in a directory named `digitalExperiences` under the `PACKAGE_DIRECTORY` directory. The `digitalExperiences/site` directory contains a folder for each enhanced LWR site in your org.

## Documents

Documents must be inside the directories of their parent document folder. The parent document folder must be in a directory called `documents`. Each document has a corresponding metadata XML file that you can view with an XML editor.

![screen shot of sample documents folder structure](https://developer.salesforce.com/media/sfdx-dev/sdd_documents_folder.png)
