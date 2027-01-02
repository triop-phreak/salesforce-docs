---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9ae5fc932e9ede51665a05ad9f20b9bc694e0ebd8ba2847b5a24d8ffb6ff056
title: Enable Debug Mode in Salesforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/debug/debug-mode-enable.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/debug-mode-enable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e08ef1fd2c0171d15a3bc7b14af0b4ff2c504bb380cac633f973a1aaf9b8ad0
products:
  - Salesforce Platform
---
# Enable Debug Mode in Salesforce

Enable debug mode to make it easier to debug JavaScript code. Only enable debug mode for users who are actively debugging JavaScript. Salesforce is slower for users who have debug mode enabled.

To enable debug mode for users in your org:

1.  In Salesforce, from Setup, enter `Debug Mode` in the Quick Find box, then select **Debug Mode Users**.

    Users with debug mode enabled have a check mark in the Debug Mode column.

2.  In the user list, locate any users who need debug mode enabled. If necessary, use the standard list view controls to filter your org’s users.

3.  Select the checkbox next to users for whom you want to enable debug mode.

4.  Click **Enable**.

**tip:** If you see only a few lines of code in a JavaScript file, then debug mode is not enabled. If enabling debug mode doesn’t reset the code in the code editor, do a hard reload. With DevTools open, right-click the browser Reload button and then click **Hard Reload**.

To disable debug mode for a user, follow the preceding steps and click **Disable** instead of **Enable**.

**See Also**

- [Debug Mode](https://developer.salesforce.com/docs/platform/lwc/debug/debug-debug-mode.md)
