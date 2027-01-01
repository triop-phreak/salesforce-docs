---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa3795a2c8393edeef407a196ca43a100b3f7423a95825e32c6c1508fb19b2fe
title: Einstein Recommendations FAQs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_personalization_builder_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_personalization_builder_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e1aff44fb80b7ccae6efecc8075bd535e5cb0c9c97ec82407fa0504d6acd72f
description: Get the answers to frequently asked questions about Einstein Recommendations.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein Recommendations FAQs

Get the answers to frequently asked questions about Einstein Recommendations.

- **[Can I Execute an Abandoned Cart or Abandoned Browse Email by Querying Einstein Recommendations Data Extensions?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_faq1.htm&release=264.0.0&type=5)**  
    Use Behavioral Triggers to create a list used in a send or journey.
- **[If We Have Not Activated an Entry Event, Why Am I Receiving a Triggered Send to My Email Address?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_faq2.htm&release=264.0.0&type=5)**  
    Einstein Recommendations sends an email at the address you provided for triggered send testing and the data filter is operating as expected. We remove the data filter so that the emails send to all customers.
- **[Can You Add Multiple Attributes from the Same Field, Such as When a Category Is Both Sandals or Leather Then Apply the Action?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_faq3.htm&release=264.0.0&type=5)**  
    Yes, you can add multiple attributes from a field.
- **[Can You Apply a Rule Based on an Individual Profile, for Instance, When a Customer’s Purchase History Contains a Product with a Category of Couch, Exclude Products with a Category of Sofa?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_faq4.htm&release=264.0.0&type=5)**  
    Yes, you can configure a rule to apply based on customer attributes.
- **[Can You Specify Certain Scenarios a Rule Must Be Applied To?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_faq5.htm&release=264.0.0&type=5)**  
    No, rules are applied at a page level or channel level.
- **[Can Different Rules Be Applied to Each Zone on a Page with Multiple Zones?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_faq6.htm&release=264.0.0&type=5)**  
    No, rules are applied at the page or channel level.
- **[Does Apple Safari Intelligent Tracking Prevention Impact Einstein Recommendations?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_faq7.htm&release=264.0.0&type=5)**  
    Yes. Apple's Intelligent Tracking Prevention is a WebKit feature that reduces cross-site tracking by limiting cookies and other website data. This feature works for Safari web browser users. Due to the limited nature in which the Einstein Recommendation platform uses cookies, Einstein Recommendations work as designed for Safari users. Some users have reported that they must disable Safari's cross-site tracking feature to see the recommendations. If the recommendations aren’t appearing on your main page, try enabling Safari’s **Prevent cross-site tracking** setting. The cross-tracking option is enabled by default.
- **[Why Does the System Add WF to a Scenario Name in an Einstein Recommendations Report?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_faq13.htm&release=264.0.0&type=5)**  
    The letters WF in the scenario name indicates the first scenario used to produce recommendations on a page where waterfall predictions are enabled.
- **[Will My Recommendation Show Items That Were Already Purchased?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_faq8.htm&release=264.0.0&type=5)**  
    No, purchased items are excluded in your recommendations.