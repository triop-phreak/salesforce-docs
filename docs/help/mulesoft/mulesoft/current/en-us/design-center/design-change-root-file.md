---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d5bc592d665f46d736456591b41e53fb48ccb57779b8fb4f6bd5ca4ce9e71550
title: Root Files in Projects in the Text Editor in API Designer
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/design-center/design-change-root-file.md
canonical_url: https://docs.mulesoft.com/design-center/design-change-root-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c15a9d7b784fb38b6d5c33b39eaaf109b70dd57f813558719684571f9cac98e6
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
---
product: Design Center
---

# Root Files in Projects in the Text Editor in API Designer

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In API-specification projects that you create in the text editor and in API-fragment projects, one
file is always designated as the "root file." In the **Files** pane, the root file is indicated with
a rectangle that is labeled **Root file**. When you publish your project to Anypoint Exchange, the
root file sets the context for the parser that validates the files in the project.

For example, suppose that a RAML API-specification project contains two specifications, each
including (with the `!include` keyword) a different set of API fragments that are also in the
project. When you publish the project to Exchange, all of the files in the project are published.
However, Exchange needs to validate the specification and the files that it includes. Without a root
file, Exchange cannot ascertain which file to parse first and which set of files to parse.

As another example, suppose that you want to publish an API-fragment project that contains several
fragments, one of which is independent and the remaining files of which are a library fragment and
its dependencies. If no root file is specified in the project, Exchange cannot parse the files
correctly. In this case, you could set the independent fragment as the root file, indicating to
Exchange that the file can be parsed alone. Alternatively, you could set the library file as the
root file, indicating to Exchange that parsing should begin with that file and proceed to the
dependent fragments.

> [!NOTE] The first time that you open in the text editor a project that was created before the
> February 8, 2020 release of API Designer, you are prompted to set a root file.

## Root Files in API-Specification Projects in the Text Editor

Every API-specification project is created with a default root file. You can switch the root file
when there is more than one specification in a project.

### The Default Root File

When you create an API-specification project, the file that is created by default is set to be the
root file:

![The default root file in an API-specification project named "Orders API"](/mulesoft/current/en-us/design-center/_images/apid-default-root-file-api-spec-project.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The name of the RAML API-specification project is <code>Orders API</code>.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>The default file, which is named <code>orders-api.raml</code> and is set as the root file because every API-specification project must have a root file.</td></tr></tbody></table>

### Setting the Root File in an API-Specification Project That Contains More Than One Specification

When you import a specification into a project, API Designer asks whether you want to set the
specification as the root file of the project.

You can set any specification in an API-specification project as the root file of that project. For
example, the following image shows that a project contains two specifications:

![An API-specification project with two specifications. The current root file is the RAML version of the specification.](/mulesoft/current/en-us/design-center/_images/apid-root-file-api-spec-project-multi-specs.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The OAS version of the Inventory Process API specification.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>The RAML version of the same specification. This version of the specification is currently set as the root file.</td></tr></tbody></table>

When you click the three dots to the right of a specification that is not currently the root file,
the menu that appears provides an option for setting that specification as the root file:

![The Set as root file option at the top of the menu opened by clicking the three dots.](/mulesoft/current/en-us/design-center/_images/apid-root-file-api-spec-project-multi-specs-2.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The three dots that open the action menu for a file when clicked.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>The <strong>Set as root file</strong> option at the top of the action menu.</td></tr></tbody></table>

## Root Files in API-Fragment Projects

Every API-fragment project is created with a default root file. You can switch the root file when
there is more than one fragment in a project.

### The Default Root File in API-Fragment Projects

When you create an API-fragment project, the file that is created by default is set to be the root
file:

![The default root file in an API-fragment project named "Retail Common."](/mulesoft/current/en-us/design-center/_images/apid-default-root-file-api-frag-project.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The name of the RAML API-fragment project is Retail Common.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>The default file, which is named <code>retail-common.raml</code> and is set as the root file because every API-fragmentation project must have a root file.</td></tr></tbody></table>

### Setting the Root File in an API-Fragment Project That Contains More Than One Fragment

When you import a fragment into an API-fragment project, API Designer asks whether you want to set
the fragment as the root file of the project.

You can set any fragment in an API-fragment project as the root file of that project. For example,
the following image shows that a project contains two fragments, the first of which is set as the
root file:

![An API-fragment project with two fragments.](/mulesoft/current/en-us/design-center/_images/apid-root-file-api-frag-project-multi-frags.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The fragment that is set as the root file.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>The other fragment.</td></tr></tbody></table>

When you click the three dots to the right of a fragment that is not currently the root file, the
menu that appears provides an option for setting that fragment as the root file.

![The Set as root file option at the top of the menu opened by clicking the three dots.](/mulesoft/current/en-us/design-center/_images/apid-root-file-api-frag-project-multi-frags-2.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The three dots that open the action menu for a file when clicked.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>The <strong>Set as root file</strong> option at the top of the action menu.</td></tr></tbody></table>
