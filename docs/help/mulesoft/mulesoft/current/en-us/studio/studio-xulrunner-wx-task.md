---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9a6f03c680d5b14486a0176c9103c3de1976178791d41404b6360e27479499d7
title: Configure XULRunner as Anypoint Studio Default Layout Engine (Windows)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/studio-xulrunner-wx-task.md
canonical_url: https://docs.mulesoft.com/studio/studio-xulrunner-wx-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f600f0b1a765a52988a635426a28279321712395ee13c8348326a8762e0506d6
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Configure XULRunner as Anypoint Studio Default Layout Engine (Windows)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Set XULRunner as the default layout engine for Anypoint Studio on Windows by pointing the Studio
configuration file to your XULRunner binaries. You can also disable ActiveX Filtering if web content
crashes while rendering.

1.  Download `XULRunner` (we recommend
    [v24.0](http://ftp.mozilla.org/pub/xulrunner/releases/24.0/runtimes/)).

2.  Unzip your package and install it.

3.  Go to your Anypoint Studio installation directory and open your `AnypointStudio.ini` file.

4.  Add a `-Dorg.eclipse.swt.browser.XULRunnerPath=` variable with the full path to your XULRunner
    binaries:

    \-Dorg.eclipse.swt.browser.XULRunnerPath={YourXULRunnerFolder}

    > [!TIP] XULRunner binaries are located in the folder where you extracted the XULRunner package.

Additionally, if you are experiencing unexpected crashes when rendering web content, you must
disable **ActiveX Filtering**:

1.  In Internet Explorer, select the **Tools** button.

2.  Select `Internet options`.

3.  Go to the `Security` tab, select the **Internet** zone and click on the `Custom level…` button.

4.  Navigate to the `ActiveX controls and plug-ins` option and select **Disable**

## See Also

- [Configure XULRunner as Anypoint Studio Default Layout Engine (Linux)](https://docs.mulesoft.com/studio/studio-xulrunner-lnx-task)

- [Configure XULRunner as Anypoint Studio Default Layout Engine (macOS)](https://docs.mulesoft.com/studio/studio-xulrunner-unx-task)
