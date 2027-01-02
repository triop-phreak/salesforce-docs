---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79f6ea0f71837cb1901f05c636878f3c76b65ab9ecd8e16f9188458f8270e68b
title: Create a Test Drive Org with Environment Hub
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/free-trial-configure-test-drive.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/free-trial-configure-test-drive.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f765282b4defde5df8d48aa2b18552578865d0802b259f404d2b879c169b0cfa
products:
  - AppExchange
---

# Create a Test Drive Org with Environment Hub

Use Environment Hub and a preconfigured Trialforce template to create a test drive org. The Trialforce template is managed by Salesforce and handles several test drive configuration steps for you.

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To set up and configure Environment Hub:|Manage Environment Hub|

## Steps

1.  Log in to your Partner Business Org (PBO).

2.  From the App Launcher, select **Environment Hub**, and then select **Create Org**.

3.  For Purpose, select **Test/Demo**.

4.  For Create Using, select **Trialforce Template ID**.

5.  For Trialforce Template ID, enter `0TTKe000000oNwz`.

    This ID is the Salesforce-managed Trialforce template for test drive orgs.

6.  Enter a name for the org.

7.  Enter a first name, last name, and username for the org’s admin user.

8.  Select **I have read and agreed to the Master Subscription Agreement**, and then select **Create**.

    In a few minutes, we email you login instructions for the test drive org.

9.  Follow the login instructions, and set a password for the admin user.

## Next Steps

Log in to the test drive org as the admin user to install your solution and complete additional configuration. Then use the admin user to create a read-only evaluation user, so customers can explore the test drive org without login credentials.
