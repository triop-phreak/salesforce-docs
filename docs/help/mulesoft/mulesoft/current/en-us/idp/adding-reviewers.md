---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 94545770684a4e4ea3e543b4d8230b7fc9d3d1300a7436ac50f5e2f32b27396b
title: Adding Reviewers
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/idp/adding-reviewers.md
canonical_url: https://docs.mulesoft.com/idp/adding-reviewers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: acce2d0bff51e84ebb9ba18ed90f63ea236c35a6f289cb174f058866bb892a72
description: MuleSoft Documentation Site
products:
  - IDP
latest: true
---
---
product: IDP
---

# Adding Reviewers

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add one or more reviewers to a document action to verify and correct the documents queued for review
due to low confidence score values or missing required fields. You can add single Anypoint Platform
users or teams as reviewers.

Add reviewers to a new document action while creating it or an existing document action by editing
it.

## Before You Begin

Ensure you have any of the following Anypoint permissions:

Manage Actions

Gives a user complete access to IDP and assigns reviewer permission by default for every document
action.

Build Actions

Enables a user to create, edit, publish, and execute document actions and assign reviewers to the
actions.

## Add Reviewers to a New Document Action

To create a new document action and add reviewers:

1.  In the sidebar, click **Document Actions**.

2.  Click **Create New**.

3.  Select the type of document to use as a template, specify a name for your document action, and
    click **Create**.

4.  In the **Reviewers** panel, click **Edit**.

5.  Search for a user or team and click **Add**.

    Repeat this step until you finish adding reviewers.

6.  Click **Apply**.

## Add Reviewers to an Existing Document Action

To edit an existing document action and add reviewers:

1.  In the navigation panel, click **Document Actions**.

2.  Click a document action to open its view page.

3.  In the **Reviewers** panel, click **Edit**.

4.  Search for a user or team and click **Add**.

    Repeat this step until you finish adding reviewers.

5.  Click **Apply**.

## See Also

- [Publishing Document Actions](https://docs.mulesoft.com/idp/publishing-document-actions)

- [Analyzing Documents Using Pre-Built Schemas](https://docs.mulesoft.com/idp/creating-document-actions)

- [Reviewing Processed Documents](https://docs.mulesoft.com/idp/reviewing-processed-documents)
