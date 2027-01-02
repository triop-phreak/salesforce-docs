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

- [Publishing Document Actions](publishing-document-actions)

- [Analyzing Documents Using Pre-Built Schemas](creating-document-actions)

- [Reviewing Processed Documents](reviewing-processed-documents)
