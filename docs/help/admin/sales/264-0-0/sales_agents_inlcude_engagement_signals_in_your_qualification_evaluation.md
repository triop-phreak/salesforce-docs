---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 448a52b24e213382a2a04ad629c701a3de03d301b4289e3338395f0843b56c54
title: Include Engagement Signals in Your Qualification Evaluation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agents_inlcude_engagement_signals_in_your_qualification_evaluation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agents_inlcude_engagement_signals_in_your_qualification_evaluation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d7b4d413ed537436a56f8e8173ded01b28956088eb3594d21c4ef5ba1c84e35
description: Engagement signals, if configured by your company, can be important data points for your agent to use when rating a lead, contact, or a person account. Update the Qualified record prompt in Prompt Builder to include references to engagement signals and history.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Include Engagement Signals in Your Qualification Evaluation

Engagement signals, if configured by your company, can be important data points for your agent to use when rating a lead, contact, or a person account. Update the Qualified record prompt in Prompt Builder to include references to engagement signals and history.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Einstein for Sales.</td></tr></tbody></table>

Here’s an example of customizing the Qualify Lead prompt template instructing the agent to consider additional data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note The bold text represents the parts of the prompt template that were customized for this use case.

## Prompt Template

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_example.png)

Example

`Qualification Rating Definition:`

```
  Hot - This prospect is "Qualified." They may have buying intent, are highly
          engaged, and are ready to talk to sales. They will have a valid engagement signal for product browsing represented by:
          {!$User.Contact.
```

**Product Browse Engagement}**

```
  They may have explicitly mentioned wanting to meet with the Sales Team, have agreed to
          scheduling a meeting, or have over 2 interactions. Also, the majority of information from
          their Lead Record matches with the ICP. Also, the Lead Record has all information
          regarding the fields from Define Required Field.
```

```
  Warm - This prospect is "Qualified". They do show some interest. They may have over
          1 interaction or have agreed to meeting with the Sales Team (without explicitly asking for
          the meeting). There may also be little information from their Lead Record that matches
          with the ICP. Also, the Lead Record has all information regarding the fields from Define
          Required Field.
```

```
  Cold - This prospect is "Not Qualified". The Lead Record has at least one missing
          field. They may have said "no" to scheduling a meeting, or show little interest in the
          conversation or in purchasing. Also, little to no information from their Lead Record
          matches with the ICP.
```