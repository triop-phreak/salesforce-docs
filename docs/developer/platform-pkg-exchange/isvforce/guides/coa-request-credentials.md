---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f55b4b518e784e8328db4f5f157a1b654881ba9fce980da727112467e198a420
title: Request Service Order Credentials for the Channel Order App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/coa-request-credentials.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/coa-request-credentials.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8224ea79bb474e88a17cb488e75abc4ca94fc8c166ea017047641257f37c6085
products:
  - AppExchange
---

# Request Service Order Credentials for the Channel Order App

Before you connect the Channel Order App (COA) to Salesforce, request service order credentials on Salesforce Help. Your credentials consist of a unique username, API key, and activation code. You provide these credentials in the COA to establish a connection to Salesforce.

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To manage custom apps:|Customize Application|

**important:** Service order credentials expire after 24 hours. To avoid issues connecting to Salesforce, finish the COA setup process soon after you receive your credentials.

## Steps

1.  Launch the COA guided onboarding experience. If the guided onboarding experience is already open, skip these steps.

    1.  Log in to the org where the COA is installed.

    2.  Open the App Launcher.

    3.  In the search field, enter `COA Guided Onboarding`, and then select **COA Guided Onboarding**.

2.  Go to this onboarding task: Request Service Order Credentials.

3.  Click **Request Service Order Credentials**.

    You’re directed to Salesforce Help to log a case.

4.  Fill the required fields on the case submission form.

    |Field|Details|
    |-----|-------|
    |Subject|Enter: `Requesting COA Service Order Credentials`|
    |Description|Answer these questions:<ul><li>Do you have an active reseller agreement?</li><li>What is the name of your solution?</li><li>Did your solution pass security review?</li><li>Did you complete the Channel Order App module on Trailhead?</li><li>What is the ID of your Partner Business Org?</li></ul>|

5.  For product and topic, select **ISV Billing & Order Support (Channel Order App Setup & Product Catalog Support)**.

6.  For org ID, provide the ID of your Partner Business Org.

7.  Select an instance type and severity level.

8.  Click **Create Case**.


## Next Steps

After your case is reviewed, we send an email with your service order credentials. This process can take a few days. After you receive the email, go back to the COA and use these credentials to connect to Salesforce.

