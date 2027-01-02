---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ffd2af7e172668a720ebff736e2946b813e2ba8cf97a0c4d4a02a4ac3327e8b
title: Tools for Writing Apex Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfvscode/guides/programming-languages/apex/apex-writing.md
canonical_url: https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/apex-writing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f07346137c76569ee6554a6cbd31f682b044de04e2f6ea1a8e53c241cd533d8e
products:
  - Salesforce Platform
---
# Tools for Writing Apex Code

Use the Apex extension included in the [Salesforce Extensions for VS Code](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode) to access code editing features. Features include code completion, type definitions, Apex class and trigger outlines, code refactoring, and syntax error detection.

## Code Completion

The Apex extension provides context-sensitive suggestions when you’re working in an Apex class or trigger. As you type, auto-completion lists members, such as methods or variables. The auto-completion list also shows the documentation for the suggestions. Use these keys:

- Ctrl+space to view code completion suggestions
- Arrow keys to navigate between the suggestions
- Enter key to select from the suggestions

![Animation showing code completion of PropertyController](https://developer.salesforce.com/docs/platform/media/vscode/apex_completion_with_doc.gif '{"class": "image-lg"}')

To change how suggestions are pre-selected, see [IntelliSense — Suggestion Selection](https://code.visualstudio.com/docs/editor/intellisense#_customizing-intellisense).

## Code Snippets

Code snippets are available for scaffolding class and interface definitions, and various statements, such as loops and conditional statements. When you’re working in an Apex class or trigger, run `Insert Snippet` from VS Code Command Palette to view the available snippets. You can also view these code snippets as code completion suggestions.

Out of the box snippets for Salesforce development are available in these repositories:

- [Apex Code Snippets](https://github.com/forcedotcom/salesforcedx-vscode/blob/develop/packages/salesforcedx-vscode-apex/snippets/apex.json)
- [HTML Code Snippets for LWC development](https://github.com/forcedotcom/salesforcedx-vscode/blob/develop/packages/salesforcedx-vscode-lwc/snippets/lwc-html.json)
- [JavaScript Code Snippets for LWC development](https://github.com/forcedotcom/salesforcedx-vscode/blob/develop/packages/salesforcedx-vscode-lwc/snippets/lwc-js.json)

## Example Custom Snippet

The real power of snippets comes with customizing snippets for your own use. Follow these steps to create a custom Apex snippet that lets you quickly write a simple SOQL query:

1. Run the **Snippets: Configure User Snippets** command from the Command Palette.
2. Select `apex.json` to open the file.
3. Add this snippet code to the file:

   ```
   "SOQL" : {
        "prefix": "soql",
        "body": [
            "[SELECT ${1:field1, field2} FROM ${2:SobjectName} WHERE ${3:clause}];"
        ],
        "description": "Apex SOQL query"
    }
   ```

4. Save the file.
5. Use this snippet in your Apex class file by typing "soql" and selecting to add this snippet to your code.
6. The code snippet `[SELECT field1, field2 FROM SobjectName WHERE clause];` is added to your Apex file.

For more information about snippets, see [Snippets in Visual Studio Code](https://code.visualstudio.com/docs/editor/userdefinedsnippets).

## Custom Metadata Templates

In addition to the generic snippets feature available in VS Code, you can use custom templates to create metadata for an Apex class or trigger. Here's an example of using a template for your Apex classes:

1. Edit the `DefaultApexClass.cls` file with your custom code:

```
//Copyright (c) <year><copyright holder>

public with sharing class <%= apiName %> {
      public <%= apiName %>(String prop) {
   this.prop = prop;
      }
  @AuraEnabled
    public static List<SObject> getRecords(){
      try {
          return [Select Id from Sobject];
      } catch (Exception e){
          throw new AuraHandledException(e.getMessage());
      }
    }
}
```

1. Run the **SFDX: Create Apex Class** command from the Command Palette.
2. Enter `ApexClass` for filename.
3. Accept the default directory location.

Confirm that the `ApexClass.cls` file contains your custom code.

## Intellisense for SObjects

To ensure that the Intellisense feature correctly prompts completion suggestions, you must refresh the SObject definitions. Run the **SFDX: Refresh SObject Definitions** command from the Command Palette.

You can now preview, view, or go to definitions of:

- User-defined Apex
  - Classes (from definitions of extending classes)
  - Constructors
  - Interfaces (from definitions of implementing classes)
  - Methods
  - Properties
  - Variables (local and class variables)
- Standard objects
  - Fields (standard and custom fields)
  - Object definitions
- Custom objects
  - Fields
  - Object definitions

When you refresh SObject definitions, the extension uses the default org to generate Apex classes. These classes represent the standard and custom objects that the current user has access to. We recommend that you don’t edit these representative Apex classes because these classes are intended to be read only. If they’re modified, it may impact the auto-completion suggestions. Also, the changes are lost when you refresh the SObject definitions.

Whenever you refresh SObject definitions, the representative Apex classes are deleted and regenerated. You can modify the SObjects either by updating the objects’ `.object-meta.xml` and `.field-meta.xml` files; Or by making changes declaratively in the default org. After modifying the SObjects, make sure to sync your local project and the default org.

When you launch the Salesforce CLI Integration extension (which is part of the Salesforce Extension Pack) for the first time and the `salesforcedx-vscode-apex.enable-sobject-refresh-on-startup` setting is enabled, **SFDX: Refresh SObject Definitions** command is executed automatically if your project doesn’t contain any Apex classes. After you add or edit standard or custom objects or their fields, make sure to run this command.

## Go To Definitions

Apex extension provides go to definition support for user-defined Apex such as classes and methods, standard objects, and custom objects.

- To preview a definition, press and hold Ctrl (Windows or Linux) or Cmd (macOS) and hover over the item whose definition you want to see.
- To view a definition, right-click the item and select **Peek Definition**, or press <kbd>Alt+F12</kbd>.
- To jump to the location of a definition, right-click the item and select **Go to Definition**, or press <kbd>F12</kbd>.

![Previewing, viewing, and jumping to a definition](https://developer.salesforce.com/docs/platform/media/shared/apex_go_to_definition.gif '{"class": "image-lg"}')

## Find All References

You can find all references to user-defined Apex such as classes, class variables, enums, interfaces, methods, and properties. To find references, right-click the item and select **Go To References** or press <kbd>Shift+F12</kbd>; Or right-click the item and select **Find All References**. The reference results are displayed in the left pane of the editor window.

## Outline View

The Apex outline view shows the structure of the Apex class or trigger that’s open in the editor.

- To view the list of the symbols in the file, press <kbd>Ctrl+Shift+O</kbd> (Windows or Linux) or Cmd+Shift+O (macOS).
- To go to one of the symbols, select it from the list.

![Outline view, showing the symbols in an Apex class](https://developer.salesforce.com/docs/platform/media/vscode/apex_outline1.png)

The Explorer in the Side Bar also provides an Outline view to assist you while working on your project.

## Syntax Errors

Any syntax errors such as a missing semicolon or a bracket are marked with a red squiggly line in the editor. The Problems panel also lists the syntax errors. To go to the source file with the syntax error, double-click the error.

![Problems view, showing a missing semicolon in an Apex class](https://developer.salesforce.com/docs/platform/media/shared/apex_problems.png '{"class": "image-lg"}')

## Quick Fix

When you reference a method that isn’t declared in your source, use the Quick Fix widget to automatically declare the method.

Declare Missing Methods quick fix can be invoked in these ways:

- When you click the name of an undeclared method, a light bulb appears on the left side of the editor window. Click the lightbulb and then click **Create method ‘yourMethod’ in ‘yourClass‘** to make the quick fix.

![GIF showing declare missing methods quick fix invocation via light bulb](https://developer.salesforce.com/docs/platform/media/shared/declare-missing-methods-1.gif '{"class": "image-md"}')

- Hover over the method name and click **Quick Fix** in the window. Then, click **Create method ‘yourMethod’ in ‘yourClass‘** to make the quick fix.

![GIF showing declare missing methods quick fix invocation via window](https://developer.salesforce.com/docs/platform/media/shared/declare-missing-methods-2.gif '{"class": "image-md"}')

**note:** The keyboard shortcut for the Quick Fix widget is <kbd>Cmd+</kbd> in macOS and <kbd>Ctrl+</kbd> in Windows and Linux.

## Anonymous Apex

It’s common to keep Apex code in your project for executing certain tasks. By default, a new project has a `scripts/` directory that contains an example `hello.apex` file. We recommend that you use this directory to create your Anonymous Apex files by using the `.apex` file extension.

You can execute [Anonymous Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_anonymous_block.htm) in VS Code in two ways:

1.  Select any Apex code and run the command **SFDX: Execute Anonymous Apex with Currently Selected Text**.
2.  To execute the entire context of a file, run the command **SFDX: Execute Anonymous Apex with Editor Contents**.

In both cases, the result of the executed code is printed to the output pane.

![SFDX: Execute Anonymous Apex with Currently Selected Text](https://developer.salesforce.com/docs/platform/media/vscode/apex_execute_selected.png '{"class": "image-lg"}')

It’s common to keep Apex code in your project for executing certain tasks. By default, a new project has a folder `scripts/apex` that contains an example `hello.apex` file. It's recommended that you use this folder to create your Anonymous Apex files by using the `.apex` file extension.


## See Also

[Custom Code Templates](https://developer.salesforce.com/docs/platform/extension-pack-features/byotemplate.md)
