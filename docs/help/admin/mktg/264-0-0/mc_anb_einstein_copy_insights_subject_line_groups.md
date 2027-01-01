---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 955d0daeb6e77947e49110e1241873ff62379b641ab5ceee0b6e40456286c6da
title: Subject Line Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_anb_einstein_copy_insights_subject_line_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_copy_insights_subject_line_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3056fc065ca4afae12c6f53ff267532be00ea498326c474cc74a3dcc3b53526
description: Einstein analyzes most of your commercial subject lines in order to detect and surface interesting insights and patterns in the language that you use.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Subject Line Groups

Einstein analyzes most of your commercial subject lines in order to detect and surface interesting insights and patterns in the language that you use.

When subject lines across multiple sends are identical or similar, Einstein automatically groups them. Then Einstein calculates a single, unweighted average performance rate to more accurately understand language performance. These grouped subject lines are the primary input data to all of the Einstein Copy Insights models, including those models used to generate language-related insights and performance predictions.

Often there’s a correlation between when Einstein detects a similar word or phrase and the AMPscript that’s used, but such a correlation isn’t guaranteed. Static text isn’t always recognized as unique across sends. AI-driven consolidation happens based on the language found, regardless of how the subject line was created, when it was sent, or who received it. Some examples:

- The subject line for sale email is the same for all recipients except for the product or discount value.
- A birthday message is the same for all recipients except for the recipient’s name.

AI cosolidates %%firstname%% in Content Builder, but more complex AMPscript strings aren’t always consolidated properly.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)

Tip When Einstein groups similar subject lines in the Subject Line Analytics widget, the similar words or phrases are indicated with \_\_\_. For example, you see Happy Birthday \_\_\_.

You can see language with AMPscript and \_\_\_ in ECI dashboards for up to 90 days after you activate ECI. ECI doesn’t collect fully rendered subject lines until the app is activated. To help decrease the amount of time it takes to create meaningful results, ECI pulls from a blend of rendered subject lines and subject lines as they appear in Marketing Cloud Engagement. Subject lines can include AMPscript.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_example.png)

Example

A marketer for a global charity uses Journey Builder to manage donation follow-up. They refresh content quarterly, using AMPscript like %%=v(@customSubjectLine)=%% in their subject line. The marketer can dynamically use one of these three options based on the type of donation.

- %%firstname%%, your donation counts!
- Thanks for the donation, %%firstname%%.
- We love the love

When Einstein evaluates historical subject line performance each of the three options are considered independently, even though they can be part of the same send. For example, consider these engagement rates.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Overall Send Engagement Rate</td><td class="slds-cell-wrap" style="vertical-align:top;">33%</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">%%firstname%%, your donation counts!</td><td class="slds-cell-wrap" style="vertical-align:top;">45%</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Thanks for the donation, %%firstname%%</td><td class="slds-cell-wrap" style="vertical-align:top;">22%</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">We love the love</td><td class="slds-cell-wrap" style="vertical-align:top;">31%</td></tr></tbody></table>

The unweighted average engagement rate for the send is 33%. But test subject lines are evaluated against the language and language-specific engagement rates (subject line groups) to determine potential effectiveness.

If the marketer sends a separate one-off email with an identical or similar subject line to one of the three options shown, the subject lines are grouped. Subject lines are represented one time in Einstein Copy Insights.

#### See Also

- [Create a Content Test](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_content_selection_test_content_before_sending.htm&release=264.0.0&type=5 "Use Einstein Content Testing to compare up to 32 images to determine what works best. You can create automated tests or manual A/B/n tests. You can also access previous tests on the Content Test page. Draft, completed, and archived tests aren’t available.")
- [Global Model Data Opt In and Opt Out in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_sto_global_data_model.htm&release=264.0.0&type=5 "Einstein intelligence is built on data. The more data Einstein has, the more powerful the resulting predictions. Most organizations don’t have enough data to build their own models. To give you more meaningful predictive AI, Salesforce builds global predictive models that scan for aggregate, anonymous trends across many Salesforce customers. To protect your customer data, your account is opted out of the global data model by default.")