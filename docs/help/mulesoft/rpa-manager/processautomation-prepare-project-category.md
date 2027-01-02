---
product: RPA Manager
---

# Manage Categories

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Process team members organize projects into categories.

Manage a set of categories from which process team members can choose one when they create a
[process evaluation](processevaluation-propose#create-a-process-evaluation) or an
[automation project](processautomation-manage#create-an-automation-project).

A category describes the environment of a process in a few keywords, for example
`Customer Support Mythical University` or `Finance`.

A process can only belong to a single category.

First, create a standard category, so the process team can start with process automation quickly.
The team can change the category of a process later. After the team automates the first few
projects, create an archive category to move the completed projects there.

## Before You Begin

- Ask an organization administrator in Access Management to assign you the required permissions:

  <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Action</th><th>RPA Permission</th><th>Deprecated RPA Permission</th></tr></thead><tbody><tr><td><p>Open the <strong>Process Automation</strong> module.</p></td><td><p>RPA Automations Designer, RPA Automations Contributor, RPA Automations Manager, RPA Administrator</p></td><td><p>Process Automation Open</p></td></tr></tbody></table>

## View All Categories

To view all existing categories for automation projects, open the **Process Management** view of the
**Process Automation** module.

## Create a Category

Create a category that process team members can choose when they create a process evaluation or an
automation project.

The name of a category should consist of a unique set of distinct keywords that describe the common
environment of a set of processes.

To create a category:

1.  Open the **Process Management** view of the **Process Automation** module.

2.  Click **Create**.

3.  Enter a name in the **Create a category** window.

4.  Click **OK**.

The category panel shows the number of contained projects and how many are in development and in
production.

## Edit a Category

Edit a category to render its name more precisely:

1.  Open the **Process Management** view of the **Process Automation** module.

2.  Click **Edit** (![pen-to-paper symbol](_images/edit-icon.png)) on the panel of the category to
    edit.

3.  Change the name in the **Edit the category** window.

4.  Click **OK**.

## Remove a Category

Remove categories that are no longer needed.

You can only remove categories that do not contain processes.

To remove a category:

1.  Open the **Process Management** view of the **Process Automation** module.

2.  Click **Remove** (![trash symbol](_images/delete-icon.png)) on the panel of the category to
    delete.

## Open a Category

To view the contained projects, open the category:

1.  Open the **Process Management** view of the **Process Automation** module.

2.  Click the name of the category.

The project panels show the data and actions of the project.

## See Also

- [Assign a Category to a Process Evaluation](processevaluation-propose#processevaluationdata-category)

- [Assign a Category to an Automation Project](processautomation-manage#projectdata-category)
