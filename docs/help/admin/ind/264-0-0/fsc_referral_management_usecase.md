---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acbea773ad10f6213abe7fc5cac74021d23d6150280f277d72deb7a4e21b1c4d
title: Get Started with Intelligent Referral Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_usecase.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_usecase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 518a2b803b78965463e5e1546dd6f57cbdd75978aeb6285fd90676ec6c9bd597
description: Discover how Intelligent Referral Management transforms the way wealth advisors refer clients to specialists, replacing manual email handoffs with a guided, automated process.
products:
  - Financial Services
release: "264"
---
# Get Started with Intelligent Referral Management

Discover how Intelligent Referral Management transforms the way wealth advisors refer clients to specialists, replacing manual email handoffs with a guided, automated process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Use Case

Meet Ryan Dobson, a senior wealth advisor at Cumulus Wealth. Ryan has built strong relationships with his clients over the years, and he has a sharp eye for spotting when a client is ready to take their portfolio to the next level. During a routine review with Rachel Adams, Ryan notices that she's interested in diversifying into private equity for her family trust, an area that's outside his specialty. He knows exactly who can help, Natalie Wilson, Cumulus Wealth's alternative investments specialist. But without a formal process, Ryan's only option is to send Natalie an email and hope it doesn't get lost in the shuffle.

With Intelligent Referral Management, Tonya Jones, the business admin at Cumulus Wealth, sets up a branded referral intake form and configures assignment rules so that high-value alternative investment opportunities automatically route to the right specialist. Now, Ryan can initiate a referral, complete a guided intake form, and submit it, all in under two minutes. The referral automatically routes to Natalie. With Intelligent Referral Management, wealth advisors can move past email threads and missed follow-ups, and focus on what matters most, building client relationships.

To make this happen, Tonya completes two setup tasks, and Ryan takes care of the rest.

- Create a referral intake configuration: Tonya starts by creating the intake form that Ryan and other advisors see when they create a referral. She configures a welcome screen with Cumulus Wealth's branding, then sets up two steps, the first captures client information, like Rachel's name, email, and phone, along with Ryan's details as the referrer. The second step captures the opportunity details, including the referral type, area of interest, such as Alternative Investments, and the estimated business value. Once Tonya activates the configuration, the intake form is ready for advisors to use.
- Create a referral assignment rule: Next, Tonya sets up an assignment rule so that the right referrals automatically land with Natalie. She creates a rule called Alternative Investments — High Value and defines two conditions, the area of interest must be Alternative Investments, and the estimated business value must be $500,000 or more. When both conditions are met, as they are when Ryan submits Rachel's referral at $750,000, the system instantly assigns the referral to Natalie. For detailed steps, see Create a referral assignment rule.
- Create a referral: Right after his meeting with Rachel Adams, Ryan is still on the meeting playbook, when he decides to act immediately. He clicks the Create Referral quick action, and the Cumulus Wealth branded welcome screen appears. He clicks continue, and enters referral and referrer details, Alternative Investments as the area of interest, and enters $750,000 as the estimated business value. He adds a description that Rachel is looking to diversify into private equity for her family trust, and creates a referral. Within seconds, the assignment rule kicks in, and the referral is on Natalie's desk, no follow-up email needed.