---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d73b4ebddce0985f126ad7adfa84b4f112ddeff6b503169e83afe538ce0d9f30
title: Aura Development with Salesforce Extensions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfvscode/guides/programming-languages/aura-writing.md
canonical_url: https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/aura-writing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5eeb27176b8dce1e213a299b23ef76d3bd51944373950309141a255bbee3648
products:
  - Salesforce Platform
---
# Aura Development with Salesforce Extensions

The Aura Components Extension for VS Code leverages the editor's built-in code navigation and language features so that you can efficiently create Aura components.

**note:** For new components, create Lightning web components instead of Aura components. Lightning web components perform better and are easier to develop than Aura components. However, when you develop Lightning web components, you also may need to use Aura, because LWC doesn’t yet support everything that Aura does. We're actively working in each release to eliminate these gaps so that LWC works for all use cases.

## Code Completion

The Aura Components Extension builds on VS Code's language features for [HTML](https://code.visualstudio.com/docs/languages/html) and [JavaScript](https://code.visualstudio.com/docs/languages/javascript), including syntax highlighting, bracket matching, and language-specific code completions with IntelliSense. The extension provides code completion for the following Lightning Web Components resources.

## Tags

![Aura Tag Completion](https://developer.salesforce.com/docs/platform/media/vscode/vscode_aura_tag_completion.png)

**note:** If you have any Lightning web components in your workspace, those components also appear in the list of suggested completions. The Lightning web component suggestions are displayed with the proper Aura syntax.

## Attributes

![Aura Attribute Completion](https://developer.salesforce.com/docs/platform/media/vscode/vscode_aura_attr_completion.png)

## View Component Documentation on Hover

Hovering over a component name or attribute shows component documentation in the editor, as well as links to the Component Library. You can see reference documentation for Aura components and Lightning web components nested within Aura components.

Here's reference documentation for the `lightning:card` component.

![Aura Component Reference](https://developer.salesforce.com/docs/platform/media/vscode/vscode_aura_doc_on_hover.png)

## Linting

Linting provides errors about malformed or suspicious-looking code while you edit. VS Code enforces Salesforce's ESLint rules. To activate ESLint, install it from the command line. See the [Lightning Web Components ESLint Plugin](https://github.com/salesforce/eslint-plugin-lwc) and [Lightning Web Components ESLint Config](https://github.com/salesforce/eslint-config-lwc) repositories for instructions.

**note:** The linter throws an error when you include templating code inside of a CSS `style` tag. For example, this code sample throws an error `<div style="{# 'background-image:url(' + v.url+ ')'}"> ... </div>`. The linter tries to validate the templating code as CSS. This is a known issue in the Aura LSP, and you can ignore the error.

## Code Navigation

VS Code provides shortcuts to preview or jump to definitions within your code without losing track of the code you're currently working on. Learn more in the [Code Navigation](https://code.visualstudio.com/docs/editor/editingevolved) section of the VS Code documentation.

To preview a definition, hold down **Ctrl** (Windows or Linux) or **Command** (macOS) and hover over the item whose definition you want to see. This example shows a preview of the source of a `c` namespace component.

Here’s a preview of the Lightning web components definition for `AuraPubSub` that is referenced in the Aura pubsub component.
![View the source of a c namespace component](https://developer.salesforce.com/docs/platform/media/vscode/vscode_aura_goto.png)

To view a definition, right-click the item and select **Peek Definition**, or press **Alt+F12**.

To jump to the location of a definition, right-click the item and select **Go to Definition**, or press **F12**.

## Outline View

The Outline view allows you to see the outline of your component, such as its HTML tags and JavaScript properties. Invoke it with Ctrl+Shift+O on Windows and Linux and Cmd+Shift+O on Mac.

![List of symbols in a .js file from an Aura bundle](https://developer.salesforce.com/docs/platform/media/vscode/vscode_aura_outline.png)

## See Also

[Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/intro_framework.htm)

