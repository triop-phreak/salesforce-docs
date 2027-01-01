---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bd91cc3daf3b9e8c7d0b69b06e4d55362df884e7f16ae30796a091f842acdfd
title: How Einstein Campaign Insights Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_einstein_campaign_insights_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_campaign_insights_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24c3cd3176399404597d3d3572fe50341ad047a1c05330194e83476560238d41
description: Einstein Campaign Insights uses Einstein machine learning to find data related to engagement activity, content, and audience characteristics to provide real-time insights about your running campaigns. Insights are updated up to every four hours, or when a new insight is detected.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# How Einstein Campaign Insights Works

Einstein Campaign Insights uses Einstein machine learning to find data related to engagement activity, content, and audience characteristics to provide real-time insights about your running campaigns. Insights are updated up to every four hours, or when a new insight is detected.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Campaign Insights analyzes engagement with your marketing assets, and finds themes among your prospects. Each insight includes a label and supporting rationales, which provide specific prospect engagement data relative to a baseline. The rationales can be engagement-specific, or a combination of how audience segments interact with specific assets or asset types.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Insights require statistical significance. A campaign generates insights only when it performs much better or worse than other campaigns in the same Salesforce org. A prospect generates insights only when they engage significantly more or less with a campaign's assets than other prospects with similar attributes.

## Data Origin

Campaign Insights uses these data points to identify segments and trends.

- Job Title
- Industry
- Prospect Country
- Prospect State
- Engagement Data
    - Emails: Open and Click
    - Landing Pages: Views and Submissions
    - Forms: Views and Submissions

When a prospect record doesn’t contain values in these fields, the insights model explores associated lead, contact, and account records for the missing information. The model returns insights only when it can detect at least one connected campaign.

## Insight Locations

Campaign Insights are available Lightning home and campaign record home pages. Although the insights appear in the Sales Cloud, almost all data used in the model originates in Account Engagement.

In addition to seeing insights on individual records, you can create a custom report that helps you pinpoint new trends across your content and audiences. To see all the insights Einstein generates and to learn more about the efficacy of your campaigns, build a report from these available fields.

- Campaign ID
- Activity Type
- Sentiment
- Asset Field 1 (Email Subject)
- Marketing Asset ID (or Name)
- Campaign Insight ID
- Parent ID
- Email Address
- Title Phrase
- Country
- State
- Job Title
- Industry

## Insight Types

The Campaign Insights model generates global and segment insights.

Global insights consider the performance of a specific campaign or asset among other records of the same type. For example, the Let’s Get Social Webinar signup form submissions outperformed your other forms. Segment insights tell you even more, by shining a light on which audiences tend to engage with certain campaigns or assets. For example, Business Coordinators in New Jersey submitted your sign-up form less than other segments.

In either case, the Campaign Insights model looks for anomalous behavior—either higher than usual or lower than usual—and provides that information in a human-readable format.