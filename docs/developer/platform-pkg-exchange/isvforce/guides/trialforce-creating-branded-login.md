---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03c6e481d1f94225f2cefb8e529e36d157136e00d32a7acffed79e9d2612edd4
title: Create a Branded Login Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/trialforce-creating-branded-login.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/trialforce-creating-branded-login.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b49acef6c0fe501e02aff856b4890f6370eca494b971ed6dbbefca677bf76d70
products:
  - AppExchange
---

# Create a Branded Login Page

Customers typically log in to your app using the traditional `login.salesforce.com` site. A branded login page enables you to customize this domain and parts of this login page so you can provide a branded experience for your customers.

## Before You Begin

|Required Editions|
|-----------------|
|Available in: Salesforce Classic|
|Available in: **Developer** Edition|

|User Permissions Needed| |
|-----------------------|--|
|To manage Trialforce:|Customize Application|

Your custom login site includes your text and company logo, and mobile-friendly versions of your login site as well.

## Steps

1.  Log in to your Trialforce Management Organization.

2.  From Setup, enter `Login Site` in the Quick Find box, then select **Login Site**.

3.  Click **Set Up Login Site**.

4.  Select a subdomain for your login site by providing a name in the field provided. Usually, the subdomain is the name of your company.

    **note:** A login domain ends with `.cloudforce.com`, so if your company name is “mycompany,” your login domain is `mycompany.cloudforce.com`.

5.  Check the availability of the domain and then accept the terms of use.

6.  Click **Save and Launch Editor**.

7.  Use the Login Brand Editor to change how your login page looks. For additional help using the editor, click **Help for this Page**.

8.  Click **Save and Close**.

9.  If you're ready to make these changes available to your TSO, click **Publish**.

    If you decide to publish later, your changes are saved and you can edit the subdomain if you change your mind. After you publish the Login page, you can't edit the subdomain.


