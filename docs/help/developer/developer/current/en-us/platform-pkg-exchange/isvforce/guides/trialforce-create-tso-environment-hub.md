---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 054d27dbf1e4ef542fc07ec9dc78c35a0fe2a9074dcf3aea9659f0e16eb0df14
title: Create a Trialforce Source Org with Environment Hub
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/trialforce-create-tso-environment-hub.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/trialforce-create-tso-environment-hub.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e6e90beff96e2fa27a13059867ce82eb7b070a08766d57adbcda5590010f61f
products:
  - AppExchange
---

# Create a Trialforce Source Org with Environment Hub

Use the Environment Hub in a Partner Business Org (PBO) to create a Trialforce Source Org (TSO). After you create the TSO, install your package. Then configure the TSO as you want customers to experience it.

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To set up and manage Environment Hub:|Manage Environment Hub|

Before you install a solution in your TSO, associate the solution with your License Management App (LMA). If you don’t complete this step first, the trial orgs provisioned from the TSO don’t generate leads or licenses in the LMA.

## Steps

1.  Log in to your PBO.

2.  Go to Environment Hub.

3.  Click **Create Org**.

4.  For Purpose, select **Trialforce Source Organization**.

    If you don’t see Trialforce Source Organization in the list, make sure you’re logged in to a Partner Business Org.

5.  For Create Using, select **Standard Edition**.

6.  Select **Professional TSO** or **Enterprise TSO**.

7.  Provide an org name.

8.  Optionally, enter a unique name for your My Domain.

9.  Enter a username and email address for the admin account.

10. Enter a name for the TSO.

11. Acknowledge that you read the Main Services Agreement.

12. Click **Create**.

    The TSO now appears in the Environment Hub, and you receive an email with login details.

13. Log in to the TSO and install your solution.

14. Add sample records, custom profiles, new users, or other configurations that help illustrate your solution’s business value.

15. Verify that the TSO admin has a license for the solution that’s installed in the TSO.


## Next Steps

After you configure the TSO as you want your customers to experience it, you’re ready to create a Trialforce template. Before you create the template, ensure that the TSO admin has a license for the solution that’s installed in the TSO.

