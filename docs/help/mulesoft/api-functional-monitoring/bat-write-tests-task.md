---
product: API Functional Monitoring
---

# Getting Started Writing Tests

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

A test suite is composed of the following elements:

- A directory that contains a main file named `bat.yaml` that describes the structure of your test
  suite

- A `config` folder that contains files in which you specify variables

- One or more folders in which you write tests

Tests are written in the BDD Test-Writing syntax and use the `.dwl` file extension.

## Before You Begin

Before you can write and run tests, you must have access to an Anypoint Platform account.

## Use Examples to Learn the Basics

Learn the basics of writing tests using the provided examples.

To select examples:

1.  In the **Create Monitor** page, click **Switch to code editor**.

2.  In the selector menu for the code editor, select a test example. Examples include:

    - Test an expected status code

    - Validate multiple assertions

    - Set and reuse variables

    - Iterate test

    - Extract function

    - Assert with regex expression

    - Repeat N times

      The code in the code editor automatically changes to show the selected example code.

3.  Modify the example test for your own needs. See
    [BDD Test-Writing Syntax Reference](bat-bdd-reference) to understand the syntax and write your
    own tests.

4.  Validate whether the test works by clicking **Validate Test**.

> [!NOTE] The example menu is available only when creating a monitor.

## See Also

- [The website for the Deck of Cards API](https://deckofcardsapi.com/)

- [BDD Test-Writing Syntax Reference](bat-bdd-reference)

- [Creating Monitors](afm-create-monitor)

- [Modifying Monitors](afm-modify-monitor)
