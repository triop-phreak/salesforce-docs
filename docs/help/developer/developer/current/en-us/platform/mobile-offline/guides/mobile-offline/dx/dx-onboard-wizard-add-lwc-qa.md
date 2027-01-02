---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9098bc5da6509f73d18b77626c38a7415ddd87848a534727a9ae8ee3def0140
title: Add LWC Quick Actions to Mobile Layouts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-onboard-wizard-add-lwc-qa.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-onboard-wizard-add-lwc-qa.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e79f4c3a45a817860fefaf4ca007ec3a0ea29c198b83ee654a76366e0231e137
products:
  - Mobile App
---

# Add LWC Quick Actions to Mobile Layouts

For a quick action to appear in the action bar of a record view, it must be assigned to the main page layout for the record's object type.

![LWC Quick Actions mobile layout](https://developer.salesforce.com/media/mobile-offline/dx_onboard_lwc_qa.png)

Here's an example of assigning the Edit quick action for the Account object type:

1.  From Setup, open the **Object Manager**.

2.  Enter `Account` in the Quick Find box, then select **Account**.

3.  From the Account object management settings, go to **Page Layouts** and click **Account Layout**.

4.  In the **Salesforce Mobile and Lightning Experience Actions** panel, if you see a link to override the predefined actions, the page layout is using the default actions. Click the link to enable customizing the actions.
