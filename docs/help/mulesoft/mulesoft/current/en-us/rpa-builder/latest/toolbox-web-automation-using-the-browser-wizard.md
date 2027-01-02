---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 933e6c8199c6c6df6167658b50e7c88c18c7dbbd7b95c5e75fba88dea33c86ce
title: Using the Browser Wizard
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-web-automation-using-the-browser-wizard.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-web-automation-using-the-browser-wizard
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f3aaf32dd5589422b9f7ca67be0e8acfafa2b9e26805a2c8f92bff137b6d41d0
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Using the Browser Wizard

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The _Browser Wizard_ is part of _Web Automation action step_ wizards. It behaves like a normal
browser and enables you to select additional elements of a website and determine their _Xpath_.
Using the _Browser Wizard_ is required by most _Web Automation_ objects embedded in a _Web Session_.

![The Open Browser Wizard button](/mulesoft/current/en-us/rpa-builder/latest/_images/open-browser-wizard-button.png)

Clicking the **Open Browser Wizard** button in one of the wizards opens a new window that functions
as a browser and loads the URL that is defined as the initial URL for the enclosing _Web Session_.

![The Browser Wizard window](/mulesoft/current/en-us/rpa-builder/latest/_images/browser-wizard.png)

If you start the _Web Session_ with `about:blank`, you can enter a URL in the address bar of the
_Browser Wizard_ and the wizard loads this URL when you press _Enter_.

## Selecting Web Elements

When you position the cursor over the element you want to check or use within a _Web Automation_
object, the wizard highlights the element with a blue background. If hovering over the elements does
not highlight them, click on the website or web application within the _Browser Wizard_ to activate
it first.

![The Browser Wizard window showing a highlighted element](/mulesoft/current/en-us/rpa-builder/latest/_images/browser-wizard-highlight.png)

To select the highlighted element press _F2_. After selecting an element, its background turns blue
and the _XPath_ and available attributes corresponding to this element show on the Properties panel.

## Browser Wizard Toolbar

The following list describes the buttons of the _Browser Wizard_ toolbar:

- (![The Back button](/mulesoft/current/en-us/rpa-builder/latest/_images/back-icon.png)): Navigates back.

- (![The Forward button](/mulesoft/current/en-us/rpa-builder/latest/_images/forward-icon.png)): Navigates forward.

- (![The Reload button](/mulesoft/current/en-us/rpa-builder/latest/_images/reload-icon.png)): Reloads the current page.

- (![The Clear Cache and delete Cookies button](/mulesoft/current/en-us/rpa-builder/latest/_images/clear-cache-cookies.png)): Clears the
  browser cache data and Cookies.

- (![The Accept Selection and take over Input/Selection button](/mulesoft/current/en-us/rpa-builder/latest/_images/double-check-icon.png)):
  Confirms the selection and extracts the _XPath_ of the selected element along with the current
  input as values. This option is available only in the **Keystrokes to Web Element** Wizard.

- (![The back button](/mulesoft/current/en-us/rpa-builder/latest/_images/check-icon.png)): Confirms the selection and extracts the _XPath_ of
  the selected element.

## See Also

- [Common Properties (Web Automation)](https://docs.mulesoft.com/rpa-builder/latest/toolbox-web-automation-common-properties-web-automation)

- [Web Session (Chrome)](https://docs.mulesoft.com/rpa-builder/latest/toolbox-web-automation-web-session-chrome)

- [Web Session (Firefox)](https://docs.mulesoft.com/rpa-builder/latest/toolbox-web-automation-web-session-firefox)

- [Web Session (MS Edge)](https://docs.mulesoft.com/rpa-builder/latest/toolbox-web-automation-web-session-ms-edge)
