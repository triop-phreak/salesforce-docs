---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 682ad3dd8c7943ab09a2c5d1fd9305c95b7724371a4fa12592952b3d09889be2
title: Configure XULRunner as Anypoint Studio Default Layout Engine (Linux)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/studio-xulrunner-lnx-task.md
canonical_url: https://docs.mulesoft.com/studio/studio-xulrunner-lnx-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b0f681c8a1c52fd08daa7614a5a5fc3823da971ae3e4090fd81f8d16237d9801
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Configure XULRunner as Anypoint Studio Default Layout Engine (Linux)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Set XULRunner as the default layout engine for Anypoint Studio on Linux by pointing the Studio
configuration file to your XULRunner binaries.

1.  Download `XULRunner` (we recommend
    [v24.0](http://ftp.mozilla.org/pub/xulrunner/releases/24.0/runtimes/)).

2.  Unzip your package and install it.

3.  Go to `/usr/lib/anypointstudio/` and open your `AnypointStudio.ini` file.

4.  Add a `-Dorg.eclipse.swt.browser.XULRunnerPath=` variable with the full path to your XULRunner
    binaries:

    \-Dorg.eclipse.swt.browser.XULRunnerPath={YourXULRunnerFolder}

    > [!TIP] XULRunner binaries are located in the folder where you extracted the XULRunner package.

## See Also

- [Configure XULRunner as Anypoint Studio Default Layout Engine (Windows)](https://docs.mulesoft.com/studio/studio-xulrunner-wx-task)

- [Configure XULRunner as Anypoint Studio Default Layout Engine (macOS)](https://docs.mulesoft.com/studio/studio-xulrunner-unx-task)
