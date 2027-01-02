---
product: Anypoint Code Builder
---

# Viewing Project Dependencies

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

View the dependencies added to a project without inspecting the POM file. The **Project
Dependencies** list in Explorer shows each Exchange asset and version. Expand an entry to see nested
assets that a dependency pulls in.

## Before You Begin

- [Set up and access Anypoint Code Builder](start-acb).

- Open a project that includes dependencies from Anypoint Exchange.

## View Project Dependencies

To open the **Project Dependencies** list:

1.  Open the Command Palette.

    Show me how

    - Use the keyboard shortcuts:

      - Mac: Cmd+Shift+p

      - Windows: Ctrl+Shift+p

    - Select **View** > **Command Palette**.

2.  Select this command:

    ```command
    MuleSoft: Show Project dependencies
    ```

Anypoint Code Builder opens Explorer and expands **Project Dependencies**. Each entry identifies an
Exchange asset and its version. Use this list to see what the project depends on without inspecting
the POM file (`pom.xml`). If a dependency pulls in other Exchange assets, expand its entry to see
those nested dependencies.

Alternatively, expand **Project Dependencies** directly in Explorer.

Anypoint Code Builder downloads dependency files to the `.exchange_modules` directory in your home
directory. The **Project Dependencies** list shows those assets in the IDE.

## See Also

- [Creating and Using API Spec Fragments](des-create-api-fragments)

- [Using the Command Palette](start-use-command-palette)

- [Command Reference](ref-acb-commands)
