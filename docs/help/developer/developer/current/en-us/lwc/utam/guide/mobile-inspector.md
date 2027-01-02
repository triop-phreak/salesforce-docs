---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c2051cd0e439cfd7eff2a8bcc1421d6e3c2d70d88d6420fd4203f0bc40bacfd
title: Mobile Inspector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/utam/guide/mobile-inspector.md
canonical_url: https://developer.salesforce.com/docs/platform/utam/guide/mobile-inspector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1af0ba913ad39ef699f25fe844ad9daa6dd3f9c97bee923e8fdc681ed32a43d2
products:
  - Salesforce Platform
---
# Mobile Inspector

When you write a test for a native page of a Salesforce mobile hybrid application, it's often confusing to know which page objects (POs) to use. To make this page object selection process easier, use UTAM's mobile inspector. It presents you with the appropriate set of POs for the page that you're currently browsing, and identifies which page elements are affected by the methods in a selected PO.

## Workflow for Inspector

This section shows you how to use the inspector.

### Step 1: Download Page Object Artifact

The inspector reads UTAM POs contained in an artifact download from an artifact repository. An artifact is either a zip file (`.zip`, `.jar`) or a gzipped tar file (`.tar.gz`, `.tgz`).

**important:** The inspector doesn't automatically download these artifacts. Before you can use the browser extension, you must obtain an artifact as a prerequisite step.

Get UTAM POs from an artifact published to [NPM](https://www.npmjs.com/).

To get the artifact for JavaScript page objects, run this command from the command line:

```bash
npm pack salesforce-pageobjects
```

This command downloads a gzipped tar file of the artifact to the current directory.

For more information about the PO artifacts for Java and JavaScript, see [Downloads](https://developer.salesforce.com/docs/platform/utam/guide/test-sf-applications.md).

### Step 2: Install Inspector

Since the inspector is just a standard Appium Inspector with Salesforce-specific features built on top of it, you can use the Appium [installation instructions](https://github.com/appium/appium-inspector#installation) and launch it. Get the most recent published version of this app at the [Releases](https://github.com/salesforce/appium-inspector-salesforce/releases/) section of the repository.

### Step 3: Load Page Objects into the Inspector

After starting a new session with the test application, navigate to the UTAM Page Object Tree Tab.

![Inspector PageObject Window](https://developer.salesforce.com/docs/media/utam/utam-pageobject-window.png)

### Step 4: Identify Page Objects for a Native Page

To inspect the [Salesforce published Page Objects](https://www.npmjs.com/package/salesforce-pageobjects) that you’ve downloaded, you must configure the values for Page Object Module Name and Page Object Full Path. The module name for the [Salesforce mobile app](https://developer.salesforce.com/tools/mobile-debugging) is _SalesforceApp_, and for the [Mobile Publisher Playground Application](https://help.salesforce.com/s/articleView?id=sf.s1_branded_apps_playground_preview_exp_site.htm&type=5) is _playgroundapp_. The path is the full path of the unzipped package folder. For example, if you have a local package salesforce-pageobjects-2.0.0.tgz at: `${Home}/pageobjects`, after unzipping it, the full path value is `${Home}/pageobjects`.

To inspect the customer Page Object package, you only need to configure the full path of the direct parent folder of all page object json files. For example, if you have customer Page Objects under `${Home}/pageobjects/src/main/resources/spec`, the full path value is `${Home}/pageobjects/src/main/resources/spec`.

Now, you can start inspecting by clicking the **Start Inspect** button to find all the available Page Objects for the test device platform (iOS or Android) in the configured package.

![Inspect Result](https://developer.salesforce.com/docs/media/utam/inspecting-result.png)

Target a page or component by navigating the test application in your local simulator or emulator. Find out the UTAM Page Objects for the current page by clicking the **Find Current PO** button. Inspector finds all the matched root Page Object and children Page Objects. Moreover, it exposes all methods (both for Java and JavaScript) for a test script to interact with the elements on the page.

![Inspect Current Page](https://developer.salesforce.com/docs/media/utam/inspecting-current.png)
