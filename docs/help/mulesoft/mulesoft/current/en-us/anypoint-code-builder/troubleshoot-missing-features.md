---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 716a70c160296873c8cb55a90974cd4c0339e14cdcbf8d55561249bfebd2a327
title: Missing or Disabled Features
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/troubleshoot-missing-features.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/troubleshoot-missing-features
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ba316eadc4333012bfe0da0a6f65b81592efdc1a7f2af20403b6dc5c49c3eadf
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Missing or Disabled Features

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Some Anypoint Code Builder features can be disabled or hidden based on your settings.

For any features that aren’t working as expected, first
[check for problems and issues](https://docs.mulesoft.com/anypoint-code-builder/troubleshooting#check-logs).

## MuleSoft Icon Missing from the Activity Bar

If the MuleSoft icon (see [Discovering the UI](https://docs.mulesoft.com/anypoint-code-builder/start-discover-ui)) is missing from the Activity Bar,
check for and address common causes.

- [Enable Anypoint Code Builder in the Activity Bar](#enable-icon)

- [Check for Restricted Mode](#check-trusted)

- [Modify Trust Settings](#modify-trust-settings)

### Enable Anypoint Code Builder in the Activity Bar

Use the Activity Bar to enable or disable icons.

1.  Right-click the Activity Bar.

2.  Check for **Anypoint Code Builder**:

    - If **Anypoint Code Builder** is disabled, click **Anypoint Code Builder** to add the icon to
      the Activity Bar.

    - If **Anypoint Code Builder** is not present, see
      [Check for Anypoint Extension Pack Installation](https://docs.mulesoft.com/anypoint-code-builder/troubleshooting#check-extension-pack). If the
      Anypoint Extension Pack is installed, [Check for Restricted Mode](#check-trusted).

### Check for Restricted Mode

If your project or workspace is in restricted mode, the MuleSoft icon does not appear in the
Activity Bar.

To determine whether your project or workspace is trusted or in restricted mode:

1.  Open the Command Palette.

    Show me how

    - Use the keyboard shortcuts:

      - Mac: Cmd+Shift+p

      - Windows: Ctrl+Shift+p

    - Select **View** > **Command Palette**.

2.  Provide the following command to launch the **Workspace Trust** tab:

    ```command
    Workspace: Manage Workspace Trust
    ```

    If the **Workspace Trust** tab says **You are in Restricted Mode**, you can click **Trust** or
    **Trust Parent**.

    ![VS Code indicating that a project or workspace is in restricted mode](/mulesoft/current/en-us/anypoint-code-builder/_images/acb-restricted-mode.png)

3.  After trusting, check for the MuleSoft icon in the Activity Bar.

For more information about trust settings, see
[Trusting a workspace](https://code.visualstudio.com/docs/editing/workspaces/workspace-trust) in the
VS Code documentation.

### Modify Trust Settings

To modify your trust settings:

1.  Provide the following command to launch the **Workspace Trust** tab:

    ```command
    Workspace: Configure Workspace Trust Settings
    ```

2.  Review and adjust the workspace settings, as needed.

## Incomplete Flow or Corrupted XML

If a flow lacks a component or contains only a trigger, such as an HTTP Listener operation or the
Scheduler, an error similar to the following appears in the **Problems** panel and from the code
editor:

The content of element 'flow' is not complete. One of
'{"http://www.mulesoft.org/schema/mule/core":abstract-message-processor,
"http://www.mulesoft.org/schema/mule/core":abstract-mixed-content-message-processor}' is
expected.(cvc-complex-type.2.4.b)

To address this issue, add processing components or connector operations to your flow, such as a
Logger or HTTP Request operation. For reference documentation on specific connector and component
configurations, see [Anypoint Code Builder Components and Commands Reference](https://docs.mulesoft.com/anypoint-code-builder/acb-reference).

This error can also occur if XML tags in the configuration file are corrupted or not properly
closed. If you’ve already added components and the error persists, check the configuration XML for
unclosed tags. To prevent XML corruption, save your work frequently and use source control
management (SCM) to back up your projects.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
