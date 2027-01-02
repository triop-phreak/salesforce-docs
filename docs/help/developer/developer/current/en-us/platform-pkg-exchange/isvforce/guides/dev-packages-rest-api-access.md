---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42b056a9b3054b056a710f145e3b1eb881ff0155f348334f72d5a1effbf23bf2
title: Accessing REST API in Group and Professional Editions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/dev-packages-rest-api-access.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/dev-packages-rest-api-access.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 795d5e68b7a915d353f522bc1e119e40c7779365d7b62fa8ef1a52f01f8a35b2
products:
  - AppExchange
---

# Accessing REST API in Group and Professional Editions

The Lightning Platform REST API provides you with a powerful, convenient, and simple API for interacting with Lightning Platform. As a qualified partner, you can request that we enable your application for REST API calls to GE or PE orgs.

To get access to REST API, you must meet these conditions.

-   Access to the Partner Community. If you’re new, learn about and join one of the ISV Partner Programs.
-   Pass the security review. All applications enrolled in the ISV or OEM Program must go through a periodic security review.
-   Access to Salesforce Developer Edition. If you don’t already have access to a DE org, you can get the Partner Developer Edition from the Environment Hub.

To request a REST API token:

1.  Create a connected app from your DE org. Log in to your Salesforce org with your developer account. From Setup, in the Quick Find box, enter `Apps`, and then select **Apps**. In the Connected Apps section, click **New**.

    **note:** We strongly recommend that you work in an org that you plan to use for a long time, such as the one where you build your managed package or your Trialforce management org (TMO).

2.  Enter the information requested, and click **Save**. Saving your app gives you the Consumer Key and Consumer Secret that the app uses to communicate with Salesforce.
3.  Log a support case in the [Salesforce Partner Community](https://partners.salesforce.com). For product, specify **Partner Programs & Benefits**. For topic, specify **ISV Technology Request**. Provide your DE Org ID and the credentials for your connected app.

We evaluate your request and enable the appropriate permission. You receive a case notification from us. Wait 24 hours to make sure that the permission is activated. Your client_id (or Consumer Key) and client_secret (or Consumer Secret) are checked against the information that you submit via the case during the OAuth authentication. If it matches, the system allows you to communicate with GE and PE editions.

**note:** -   This permission is intended solely for REST API. It doesn’t enable your application to use SOAP API, Bulk API, or Metadata API for GE and PE editions.
-   This permission is applied only to your application. We don’t turn on the API in the GE and PE org.

