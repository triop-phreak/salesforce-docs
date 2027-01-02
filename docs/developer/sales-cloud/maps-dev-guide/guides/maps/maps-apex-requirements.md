---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4486ec3ff92ed7ca984d087efbf055f0f00462d1a1d9b941cf3da337d4bb7010
title: Salesforce Maps Apex Requirements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/maps-dev-guide/guides/maps/maps-apex-requirements.md
canonical_url: https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-requirements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5b4e716b10a69c0daeda5a92e9ef6ea54744da699186b63eab7942741ec645b
products:
  - Salesforce Maps
---

# Salesforce Maps Apex Requirements

This guide introduces you to the Apex methods you can use to perform Salesforce Maps operations without using the UI.

Before using Apex methods, ensure that you have:

-   Access to Apex classes using Enterprise, Unlimited, or Developer Editions
-   Salesforce Maps installed
-   A license for Salesforce Maps or Salesforce Maps Advanced. Methods to get current location and location history also require a license for Salesforce Maps Live Tracking
-   Access to Salesforce Maps objects and Apex classes granted through a permission set: SF Maps, SF Maps Advanced, SF Maps Live Admin, Maps User, or Maps Admin

**warning:** If you invoke methods within a flow, process builder, or trigger, avoid uncommitted work errors when you perform one of the following.

-   Call the methods through a future method
-   Call the methods as queueable

Uncommitted work errors can also arise if calling out to Salesforce Maps methods more than one time in a single transaction and the Salesforce Maps token hasn’t refreshed in the last 24 hours. If these errors occur, separate each callout into individual transactions.

Different processes refresh the token, such as plotting a route or schedule. The refresh process is almost immediate after each qualifying action occurs.

