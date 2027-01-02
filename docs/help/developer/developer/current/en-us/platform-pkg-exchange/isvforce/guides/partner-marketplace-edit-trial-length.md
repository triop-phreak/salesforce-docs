---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 628073fba355e80cf2b0038aea17c474649aa383e3ee425bce82b5c5420a911d
title: Edit Trial Length and Seats for 2GPs with PSLs in the Go-To-Market App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-marketplace-edit-trial-length.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-edit-trial-length.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 981a0dd6fcdde9089981f8e89f1d97ea0f4871071d69b6ed9b43cddd07e69f35
products:
  - AppExchange
---

# Edit Trial Length and Seats for 2GPs with PSLs in the Go-To-Market App

Change the number of trial seats or the trial expiration date for a customer's active trial of your package. For example, extend a trial to give a customer more time to evaluate your solution.

You can edit a trial for 2GPs that contain permission set licenses (PSLs). For packages that use package licenses, continue to extend trials in the License Management App (LMA). You still set the default trial length and seat count in the package metadata when you build the package.

## Edit a trial

1. In the AgentExchange GTM app, open the Partner tenant permission set license for the customer's trial.
2. Click **Edit Trial**.
3. In the Edit Trial window, in **Trial Seats**, enter a whole number of 1 or more.
4. In the **Trial Expiration Date** field, select the new expiration date. To extend the trial, select a date later than the current expiration date.
5. Save your changes.

The new values appear in the **Trial Seats** and **Trial Expiration Date** fields on the record. The customer keeps access to package features until the new expiration date. In the subscriber’s org, the permission set license shows the new number of licenses and the new expiration date.

## Convert a Trial to a Paid License

To convert a trial to a paid subscription, send an offer to the customer. When the customer accepts the offer, the paid subscription begins.
