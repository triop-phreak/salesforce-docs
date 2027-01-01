---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 546855660fa24456042d14db3e8f13095241a897e5e58b2b2cf5b2865e6fdd9a
title: Considerations for Einstein Attribution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_einstein_attribution_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_attribution_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 094b7ef1adf565f3f7afd1017bab6e9442e6dca6748a3f790e839699dc5e5e80
description: Einstein Attribution relies on certain data and some other Salesforce features. Make sure you have the correct setup before you begin.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Einstein Attribution

Einstein Attribution relies on certain data and some other Salesforce features. Make sure you have the correct setup before you begin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement</span> <strong>Advanced</strong> and <strong>Premium</strong> Editions with Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, or <strong>Unlimited</strong> Edition</td></tr></tbody></table>

## Prerequisites for Einstein Attribution

- Verify that you’re using the standard Opportunity object and that you have values in the Close Date and Amount fields.
- To get started, Einstein needs data from at least 100 opportunity contact roles (OCRs) that you have defined.
- Connect Account Engagement and Salesforce Campaigns.
- Enable and configure Campaign Influence.

## Other Things to Know

- Einstein Attribution considers data from both Account Engagement and Salesforce and removes duplicates for you.
- You can change the Campaign Influence Time Frame at any time, but when you change it, results are likely to change.
- When you use the Data-Driven Model as your default Campaign Influence model, select **Records with >0% attribution** in the Record Preference dropdown.
- We recommend that you don’t edit or delete campaign influence records created by the Data-Driven Model via the API. Your changes are overwritten each time the model is recalculated.
- If someone deletes or deactivates the opportunity stage used as the success milestone, the Data-Driven Model stops running and an error appears on the Einstein Attribution Setup page.