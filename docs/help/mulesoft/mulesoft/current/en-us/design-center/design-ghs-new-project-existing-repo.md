---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 755ec1ddd4bbd225919e24cd61c63b154a51e960777d2f19a45b11c2e8c5f575
title: Creating New Projects Synchronized from Existing GitHub Repositories
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/design-center/design-ghs-new-project-existing-repo.md
canonical_url: https://docs.mulesoft.com/design-center/design-ghs-new-project-existing-repo
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 70b9deadfd8bff3ae42e536ff736fa59d8a41a80954032f986bcd93f6d8798c2
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
---
product: Design Center
---

# Creating New Projects Synchronized from Existing GitHub Repositories

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can create a new API Designer project and synchronize it with an existing GitHub repository.

## Before You Begin

Before you create and synchronize a project, ensure you have:

- The Design Center Developer permission within Anypoint Platform

- [Installed and authorized](https://docs.mulesoft.com/design-center/design-ghs-install-authorize) the GitHub Synchronization application

- Signed into GitHub

## Synchronize A New Project

1.  On the Design Center **Projects** page, click **Create new**.

2.  Select **Sync from existing GitHub Repo**.

3.  In the **New Project** dialog, specify a name in the **Project Name** field.

4.  Select an organization and repository from which to synchronize your new project.

    > [!NOTE] The **GitHub Organization** dropdown list displays GitHub organizations that have the
    > GitHub Synchronization application installed. No organizations or repositories are listed if
    > the application is not installed.

5.  Click **Import As**.

6.  Choose the type of API project to sync: **API Specification** or **API Fragment**.

    You are navigated to the new project’s text editor.

## See Also

- [Create an API Specification with the Text Editor](https://docs.mulesoft.com/design-center/design-create-publish-api-raml-editor)

- [Helpful Features in the Text Editor](https://docs.mulesoft.com/design-center/design-helpful-features-text-editor)

- [Publish an API Specification](https://docs.mulesoft.com/design-center/design-publish)
