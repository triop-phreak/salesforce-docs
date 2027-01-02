---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a690993037e880a9452f97b43f36545d69e692f4823f6f5608822b09d7859ac8
title: Include a Link in a Notification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/cma-customize-email-add-link.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/cma-customize-email-add-link.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa8ddca1b0b8d7542513f449d65f4ffefd1e4ea8ebfde5ce3e58edbe37c2ba1b
products:
  - AppExchange
---

# Include a Link in a Notification

When a customer installs your offering, you often want to provide information that doesn’t fit in the notification, such as setup documentation. You can point customers to this information by including links in a Checkout Management App (CMA) notification.

**Audience:** ISV Partners Using the Checkout Management App

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To enable, disable, or customize notifications:|CMA Admin User|
|To create or change Visualforce email templates:|Customize Application|

Suppose that you sell a product that requires configuration after it’s installed. To help customers get off on the right foot, direct them to a page on your website that offers configuration tips. Let’s step through how to add a link to the Free Trial Signup template.

## Steps

1.  Log in to the org where the CMA is installed.

2.  Open the App Launcher, and then click **Checkout Management App**.

3.  Click **Checkout Notification Settings**.

4.  Find the template that you want to use, and then click **Edit**. For this example, choose the Free Trial Signup template.

5.  Click **Edit Template**.

6.  Modify the email template to include the `<apex:outputLink>` component, which lets you point to an external URL. For this example, add this component after the last sentence in the message body.

    ```apex
    <apex:outputLink value="https://example.com/getstarted" target="_blank">Check out our website for configuration tips.</apex:outputLink>
    ```

    **note:** The `target` attribute is set to blank, which opens the URL in a new page.

7.  Click **Save**.


