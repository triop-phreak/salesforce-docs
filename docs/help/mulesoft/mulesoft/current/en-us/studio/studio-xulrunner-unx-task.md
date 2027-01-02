---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 71330292e81ef9d71996afaaa6672b09b0ad2422bbbf6d950f9845611e362b08
title: Configure XULRunner as Anypoint Studio Default Layout Engine (macOS)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/studio-xulrunner-unx-task.md
canonical_url: https://docs.mulesoft.com/studio/studio-xulrunner-unx-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 48361a5f2ad6afaafa4bd4d85e074a01a6c0640c8ef3ae2cfd7f2019c0200ee2
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Configure XULRunner as Anypoint Studio Default Layout Engine (macOS)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Set XULRunner as the default layout engine for Anypoint Studio on macOS by pointing the Studio
configuration file to your XULRunner binaries.

1.  Download `XULRunner` (we recommend
    [v24.0](http://ftp.mozilla.org/pub/xulrunner/releases/24.0/runtimes/)).

2.  Unzip your package and install it.

3.  Go to your `/Applications` folder, right click the AnypointStudio.app package and select
    `Show Package Contents`.

4.  Navigate to `Contents > Eclipse` and open your AnypointStudio.ini file.

5.  Add a `-Dorg.eclipse.swt.browser.XULRunnerPath=` variable with the full path to your XULRunner
    binaries:

    \-Dorg.eclipse.swt.browser.XULRunnerPath={YourXULRunnerFolder}

    > [!TIP] XULRunner binaries are located in a subfolder within the directory where you extracted
    > the XULRunner package: `XUL.framework/Versions/Current/`

## See Also

- [Configure XULRunner as Anypoint Studio Default Layout Engine (Windows)](https://docs.mulesoft.com/studio/studio-xulrunner-wx-task)

- [Configure XULRunner as Anypoint Studio Default Layout Engine (Linux)](https://docs.mulesoft.com/studio/studio-xulrunner-lnx-task)
