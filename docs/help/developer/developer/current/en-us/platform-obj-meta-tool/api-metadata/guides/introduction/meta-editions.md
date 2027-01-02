---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50f95fa270e74f8687315a5dc10d6ea9f92c664d4a58a8140df171690ab9c874
title: Supported Salesforce Editions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-editions.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-editions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62e59a29db8b29e99522b7df9d7ba9eae53747b786fd29f786179613d885cf66
products:
  - Salesforce Platform
---

# Supported Salesforce Editions

To use Metadata API, your organization must use **Enterprise Edition**, **Unlimited Edition**, **Performance Edition**, or **Developer Edition**. If you’re an existing Salesforce customer and want to upgrade to Enterprise, Unlimited, or Performance Edition, contact your account representative.

We strongly recommend that you use a sandbox, which is an exact replica of your production organization. Enterprise, Unlimited, and Performance Editions come with free developer sandboxes. For more information, see [`http://www.salesforce.com/platform/cloud-infrastructure/sandbox.jsp`](http://www.salesforce.com/platform/cloud-infrastructure/sandbox.jsp).

Alternatively, you can use a Developer Edition (DE) org. A DE org provides access to all features that are available with Enterprise Edition, but is limited by the number of users and the amount of storage space. A DE org isn’t a copy of your production org/ It provides an environment where you can build and test your solutions without affecting your organization’s data. Developer Edition accounts are available for free at [`https://developer.salesforce.com/signup`](https://developer.salesforce.com/signup).

**note:** A metadata component must be visible in the org for Metadata API to act on it. Also, a user must have the API Enabled permission to have access to metadata components.

**Metadata API Access for Professional Edition**

ISV partners can request Metadata API access to Professional Edition orgs for apps that have passed AppExchange Security Review. Access is granted through an API token (client ID). This special key enables the app to make Metadata API calls to customers’ Professional Edition orgs.

As an ISV partner, you can request Metadata API access by following these steps.

1.  Submit your app for security review. See [Steps in the Security Review](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/security_review.htm) in the [ISVForce Guide](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/).
2.  After your app is approved, log a case in the [Partner Community](https://partners.salesforce.com/) in **AppExchange and Feature Requests** | **API Token Request**, and specify SOAP for the type of token.

To make calls to the Metadata API, append the API token to the [CallOptions](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-headers/meta-calloptions.html) SOAP header in your calls.
