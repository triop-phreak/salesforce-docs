---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 875ce9ae72aa52225c460b952869ddb3f6ddd45a779d3fff0a29099126cb794a
title: Install the Checkout Management App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/cma-install.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/cma-install.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 113f350021ed9081e57d78c5f1c8ef153f39fe30bb18559504c7794da97fc307
products:
  - AppExchange
---

# Install the Checkout Management App

Install the Checkout Management App (CMA) in the Salesforce org where you manage licenses, usually your Partner Business Org. The License Management App (LMA) is required to use the CMA, so make sure that you install the LMA in this org first.

**Audience:** ISV Partners Using the Checkout Management App

## Before You Begin

**note:** If you received a Partner Business Org when you joined the Partner Community, the CMA is preinstalled there. To check if the CMA is installed in your org, go to the App Launcher and look for the CMA in the list of available apps.

|User Permissions Needed| |
|-----------------------|--|
|To install packages:|Download AgentExchange Packages|

## Steps

1.  If you haven’t already, log in to AgentExchange using the credentials of the org where you want to install the CMA.

2.  Go to AgentExchange listing for the CMA: [https://appexchange.salesforce.com/listingDetail?listingId=a0N3A000000rMclUAE](https://appexchange.salesforce.com/listingDetail?listingId=a0N3A000000rMclUAE).

3.  Click **Get It Now**.

4.  Click **Install in production**.

5.  Agree to the Terms & Conditions, and then click **Confirm and Install**.

6.  Log in to the org where you want to install the CMA.

7.  Review the package installation details, and then click **Continue**.

8.  Approve access by third-party websites, and then click **Continue**.

9.  Review the API access requirements for the package, and then click **Next**.

10. Grant access to package contents, and then click **Next**.

    **note:** Salesforce recommends granting access to admins only and assigning access to other users as needed after the app is installed.

11. Click **Install**.

12. After the installation completes, go to the App Launcher and confirm that the CMA appears in the list of available apps.


**See Also**  


-   [Assign Access to the Checkout Management App](https://developer.salesforce.com/docs/platform/isvforce/guide/cma-grant-access.md)

