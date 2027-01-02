---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73915d1960ee858fbcfe346d73cc9b1594ea80fa4445b3736c9a6bbd8232eeb6
title: Unable to Work After Failed Org Authorization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/troubleshoot/sfdx-dev-troubleshoot-cancel-auth.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-troubleshoot-cancel-auth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd61aecbc2ec568a225700b3cdae10477c617f74da1317463743f2297b3492f1
products:
  - Salesforce Platform
---

# Unable to Work After Failed Org Authorization

Sometimes you try to authorize a Dev Hub org or a scratch org using the Salesforce CLI or an IDE, but you don’t successfully log in to the org. The port remains open for the stray authorization process, and you can’t use the CLI or IDE. To proceed, end the process manually.

## macOS or Linux

To recover from a failed org authorization on macOS or Linux, use a terminal to kill the process running on port 1717.

1.  From a terminal, run:

    ```nolang
    lsof -i tcp:1717
    ```

2.  In the results, find the ID for the process that’s using the port.
3.  Run:

    ```nolang
    kill -9 <the process ID>
    ```

## Windows

To recover from a failed org authorization on Windows, use the Task Manager to end the Node process.

1.  Press Ctrl+Alt+Delete, then click **Task Manager**.
2.  Select the **Process** tab.
3.  Find the process named `Node`.

    **note:** If you’re a Node.js developer, you can have several running processes with this name.

4.  Select the process that you want to end, and then click **End Process**.
