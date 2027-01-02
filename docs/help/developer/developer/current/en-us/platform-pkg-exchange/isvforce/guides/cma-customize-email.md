---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bba0994ab45e961592c0bcb70b50a4821140fec7d6a5f12bba7a19b2efe55e15
title: Modify a Notification Template in the Checkout Management App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/cma-customize-email.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/cma-customize-email.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30fb42a404aadb244c7c71876333c053cf0d16b3d86fd8c710d8218fba21fb60
products:
  - AppExchange
---

# Modify a Notification Template in the Checkout Management App

The Checkout Management App (CMA) can send email notifications in response to trial installations, purchases, and other subscription changes. We created default notifications to get you started, but you can tailor templates to your company’s needs.

**Audience:** ISV Partners Using the Checkout Management App

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To enable, disable, or customize notifications:|CMA Admin User|
|To create or change Visualforce email templates:|Customize Application|

Notification templates in the CMA are based on Visualforce email templates. The templates support advanced customizations, like merge fields and formulas.

**note:** Notification templates in the CMA also include custom components that affect email styling. You can’t modify these components, but you can remove them.

## Steps

1.  Log in to the org where the CMA is installed.

2.  Open the App Launcher, and then click **Checkout Management App**.

3.  Click **Checkout Notification Settings**.

4.  Find the template that you want to customize, and then select **Edit**.

5.  Click **Edit Template** and modify as needed, and then click **Save**.


**See Also**  


-   [Use an Organization-Wide Address on a Notification](https://developer.salesforce.com/docs/platform/isvforce/guide/cma-customize-email-org-wide-address.md)
-   [Include a Link in a Notification](https://developer.salesforce.com/docs/platform/isvforce/guide/cma-customize-email-add-link.md)

