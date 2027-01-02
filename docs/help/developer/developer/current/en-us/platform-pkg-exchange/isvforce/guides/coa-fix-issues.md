---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec689de5f8baddc12dd4ac97c989d56209e79cc8c6c0fb0716039b93290142bd
title: Fix Errors on Returned Orders
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/coa-fix-issues.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/coa-fix-issues.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93f6c61e4aac59c3fbb8796942aa2411c028046ecc81e627b1ce9cf782870e59
products:
  - AppExchange
---

# Fix Errors on Returned Orders

If you submitted an order that Salesforce can’t process, we return the order and ask you to fix the errors that we identified. You can resolve the errors by reading the comments we provide, cloning the returned order, and then submitting the new order with the changes applied.

## Before You Begin

| User Permissions Needed |                                          |
| ----------------------- | ---------------------------------------- |
| To clone orders:        | COA User<br><br>OR<br><br>COA Admin User |

## Steps

1.  Log in to the org where the Channel Order App (COA) is installed.

2.  Open the App Launcher, and click **Partner Order**.

3.  On the Service Orders tab, find the returned order.

    If you can’t find the order, verify that you selected the correct list view.

4.  Click the order, and go to Error Comment to see details about the error.

5.  Click **Clone Order**.

6.  Apply the requested changes, and then click **Submit**.


## Next Steps

If you have trouble resolving the errors, log a support case in the [Salesforce Partner Community](https://partners.salesforce.com). For product, specify **ISV Billing & Order Support**. For topic, specify **Partner Order Errors & Revisions**.

