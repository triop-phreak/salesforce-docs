---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cca5d250a08ffce4b822d6fa2097e3e00473e555c1024156ded11053aab5aa5e
title: Remove a Custom Override
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/overrides/pages-controller-customize-override-undo.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-customize-override-undo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b4337a5c3bebe302a4c5564cc7918963c8f4be7b8582bf250cafa8c0f51d957
products:
  - Salesforce Platform
---

# Remove a Custom Override

Learn how to restore the default behavior of a standard button and tab.

1.  From Setup, click **Object Manager**, and then click the object that you want to update.

2.  Click **Buttons, Links, and Actions**, and then select **Edit** from the dropdown of the desired button or tab home page.

3.  To remove the behavior in Salesforce Classic, select **No override (default behavior)**. To remove the behavior in Lightning Experience or the Salesforce mobile app, select **Use the Salesforce Classic override**.

4.  Save your changes.

    **note:** When switching from Salesforce Classic to Lightning Experience, if the URL contains `nooverride=1` in Salesforce Classic, it changes to `nooverride=true` in Lightning Experience, and you don’t see overrides for the record you’re navigating to.


**See Also**  


-   [*Salesforce Help*: Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=platform.customize_enterprise.htm&type=5)

