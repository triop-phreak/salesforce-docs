---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 41bbcdb8ba31d1d9171c9b2a7d976dac3903b0a49658fc336109450d3baba48f
title: Common Properties (Web Automation)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-web-automation-common-properties-web-automation.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-web-automation-common-properties-web-automation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 04d90d6b092190abd3fa2c3f6cf18e2418f8a68cae124dfb87ecd9698c84480f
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

# Common Properties (Web Automation)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The _Web Automation Web Session_ action steps share these _Common Properties_: **Browser Settings**

- **Browser mismatch**

  Specifies if the execution aborts when there is a browser mismatch or if it shows a warning.

- **Hide Command Prompt**

  Hides the web driver’s command prompt (default). Can be displayed again for diagnostic purposes.

- **Initial URL**

  The URL that the web session launches when it starts. Default: `about: blank`.

- **Keep out mouse**

  When selected, at the start of the _Web session_ the mouse moves to the corner defined in the
  _Move mouse to_ property. This feature enables you to avoid triggering hover effects on a website
  accidentally.

- **Move mouse to**

  Defines where the mouse pointer moves to if _Keep out mouse_ is enabled.

- **Repeat keep out mouse**

  When selected, the mouse moves to the corner defined in the _Move mouse to_ property before each
  step within the _Web Session_. This feature enables you to avoid triggering hover effects on a
  website accidentally.

- **Script Timeout \[sec\]**

  Maximum waiting time in seconds before the internal scripting of the web driver aborts. Do not
  change this value unless MuleSoft Support advises you to do so.

- **Start maximized**

  Decide wether the browser window starts maximized.

- **Webdriver Retries**

  Number of retries to establish a successful web driver connection.

- **Webdriver Timeout \[sec\]**

  After the assigned time, the web session aborts a Webdriver command.

Additionally, _Web Element_ action steps share the following _Properties_:

- **Element _XPath_**

  _XPath_ is short for _XML Path Language_. This is a special language used to uniquely identify
  elements within an XML document. Since HTML is based on XML, you can use the XPath to identify any
  object on a webpage. You can use the _Browser Wizard_ (see above) to generate XPaths or you can
  also enter them manually.

- **Window Title**

  Title of the website where the referenced element is located. This will be set when using the
  _Browser Wizard_.

- **Use Window Title**

  Determines whether or not the website title should be used to identify the correct browser tab

- **Frame Indexes / Frame Hierarchy**

  A series of indexes needed to identify elements that lie within frames. Each frame is referenced
  by its index, with individual frames separated by slashes. For example, a _Frame Index_ of _/2/1_
  means that the element lies within the first sub-frame of the second frame of the main page. This
  will be set when using the _Browser Wizard_.

## See Also

- [Using the Web Browser Wizard](https://docs.mulesoft.com/rpa-builder/latest/toolbox-web-automation-using-the-browser-wizard)

- [Web Session (Chrome)](https://docs.mulesoft.com/rpa-builder/latest/toolbox-web-automation-web-session-chrome)

- [Web Session (Firefox)](https://docs.mulesoft.com/rpa-builder/latest/toolbox-web-automation-web-session-firefox)

- [Web Session (MS Edge)](https://docs.mulesoft.com/rpa-builder/latest/toolbox-web-automation-web-session-ms-edge)
