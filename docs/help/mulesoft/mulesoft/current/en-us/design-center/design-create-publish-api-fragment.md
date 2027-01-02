---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 51072da6799c09f6aa3d81f22ef955f75ea587dc0269a416b4529cd2a891c89d
title: Create and Publish an API Fragment in the Text Editor in API Designer
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/design-center/design-create-publish-api-fragment.md
canonical_url: https://docs.mulesoft.com/design-center/design-create-publish-api-fragment
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2292cfbddfe01989f1f4f1cf42c060d5065b53d81885edb6c1d7c8ec84446b83
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
---
product: Design Center
---

# Create and Publish an API Fragment in the Text Editor in API Designer

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can create API fragments directly in RAML, OAS 3.0, and JSON Schema with the help of code
suggestions that appear within the text editor.

## About This Task

An API fragment is a document that has a version and an identifier, but is not in itself a complete
specification.  
When creating a RAML API fragment you can choose one of the following types defined by RAML.org. See
the RAML 0.8 or 1.0 specification (depending on which you want to use) for descriptions of the
types:

- Trait

- Resource Type

- Library

- Data Type

- User Documentation

- Example

- Annotation Type

- Security Scheme

To support OAS 3.0 fragment externalization, API Fragments support OAS 3.0 components and JSON
Schema:

- Component (YAML)

- Component (JSON)

- JSON Schema

OAS 3.0 components should contain only the reusable `component` objects for the different aspects of
the OAS.

## Procedure

1.  On the **Projects** page in Design Center, click **Create +**.

2.  Select **New Fragment**.

3.  In the **New Fragment** dialog, type a name for the Fragment project.

4.  Select the API specification format.

    You can choose between RAML 1.0, OAS 3.0 and JSON Schema format.

    If you choose RAML 1.0, you can select it’s fragment type.  
    You can change the name or fragment type later, if necessary.

5.  Select the type of API fragment that you want to create and click **Create Fragment**.

    _Result:_ The text editor opens. The editor is divided into three panels:

    - The left panel lists the files in your project.

      You can create new files by clicking **+**, and then **New file**. Select the API format of
      the file between RAML 1.0, OAS 3.0, JSON schema, or other. Select the file type if needed,
      name your file, and click **Create**.

      By default, the editor creates a file that has the same name as the project. This file is set
      as the root file of the project.

      You can set YAML, RAML, or JSON schema files as your root file.

      The left panel also lists the file `exchange.json`, which is a file that contains metadata
      required by Anypoint Exchange at the time that you publish your project to Exchange. This file
      is read-only.

    - The middle panel displays the editor in which you create your API fragment.

    - The right panel lists the types and resources that are in the API fragment displayed in the
      middle panel.

6.  Draft your API fragment.

    The text editor suggests RAML nodes, methods, and other elements that you can add at the
    location of your cursor.

    You can import files into your project, either separately or bundled in .zip files. The files
    can be RAML 1.0 files, JSON files, OpenAPI Specification (OAS) 2.0, or OAS 3.0 files. The files
    can be on your computer or you can specify a URL for them if they are located online.

> [!WARNING] File uploads are restricted to supported formats.

## What to Do Next

You can publish the API fragment to Anypoint Exchange.

1.  Click the **Publish** button that is in the top-right corner of the text editor, and then click
    **Publish to Exchange**.

2.  Specify a version number for the project, which Exchange treats as an _asset_. This number is
    displayed in Exchange in the **Version** section of the right pane in the page for the project.

In Anypoint Exchange, you can see the asset version of your API-fragment project by clicking **View
versions**.

After you publish the API-fragment project, other developers can include its fragments as
dependencies in their own API-specification projects.

When you publish the API-fragment project, Exchange automatically creates an API portal for it.

## OAS Components Limitations

The following list displays OAS 3.0 limitations you must consider when writing your API Fragments:

- Valid fields at the document root level are: `openapi`, `info`, `components`, and `paths`.

- Valid fields in the `info` object are `title` and `version`.

- The `paths` key must be an empty object.

## See Also

- [Import Files into an API Project](https://docs.mulesoft.com/design-center/design-import-files)

- [Exchange Public Portals](https://docs.mulesoft.com/exchange/about-portals)

- [Root Files in Projects in the Text Editor](https://docs.mulesoft.com/design-center/design-change-root-file)

- [Rename an Open Project](https://docs.mulesoft.com/design-center/design-rename-project)

- [Delete an Open Project](https://docs.mulesoft.com/design-center/design-delete-project)

- [Adding Dependencies to an API-Specification Project](https://docs.mulesoft.com/design-center/design-add-api-dependency)
