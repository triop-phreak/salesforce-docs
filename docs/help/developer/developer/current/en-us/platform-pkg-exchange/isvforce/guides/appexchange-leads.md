---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35ffa584092cc2655fe2066fe01100a040a1f32bb7934cb4a7387cba65a22a73
title: AgentExchange Leads
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-leads.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-leads.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de9e04fcadf08992ebddd2d4274ef8247beff5105e50de0209054fb0ae0c442e
products:
  - AppExchange
---

# AgentExchange Leads

When you turn on lead collection for your AgentExchange listing and a customer interacts with the listing, AgentExchange records a lead. If you enabled Web-to-Lead in your Salesforce org, AgentExchange delivers the lead to that org. Some Web-to-Lead settings prevent leads from being delivered to your org.

You collect leads when a customer:

-   Installs your solution
-   Takes a test drive
-   Watches a demo or video
-   Signs up for a free trial
-   Requests a private offer
-   Clicks **Learn More**

Before you turn on lead collection on your listings:

-   Configure Web-to-Lead in the org where you want to receive leads.
-   Turn off Require reCAPTCHA verification in the org’s Web-to-Lead settings. No AgentExchange leads are sent to the org if reCAPTCHA is turned on.

To collect leads, select and configure the customer interactions for your listing. Some interactions have requirements, such as uploading a video before enabling demo-based lead collection.

If lead collection is on, customers are prompted to fill out a sign-up form. The customer form and activity data are then shared as a lead.

**note:** You can’t modify the lead form that customers fill out. To share ideas for improving the lead form, go to [IdeaExchange](https://ideas.salesforce.com/).

Regardless of your listing’s lead-collection settings, customers can still view your demo, take a test drive, click to learn more, and install your solution.

