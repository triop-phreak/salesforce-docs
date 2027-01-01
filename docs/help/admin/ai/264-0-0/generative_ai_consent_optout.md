---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d4daaf96df9be5de74fa81dc4b2d71f4e73a79d421ef82fef09d16559f572ea
title: Manage Salesforce Access to Customer Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_consent_optout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_consent_optout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13b63f46f988a652de526d9d6a691f83acf59ea328987193532bea41f8a85a75
description: Choose whether to allow Salesforce to access Customer Data in your org. If shared, Salesforce has your consent to use Customer Data for specific purposes.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Manage Salesforce Access to Customer Data

Choose whether to allow Salesforce to access Customer Data in your org. If shared, Salesforce has your consent to use Customer Data for specific purposes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43295e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43295e72 ">To view or change sharing consent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43295e72 ">Opt Out of Customer Data Access</td>

          </tr>
        </tbody>
      </table>

## Why Share Customer Data with Salesforce?

Sharing gives Salesforce consent to use Customer Data, as defined in our Main Services Agreement (MSA), in your org for the following purposes:

- Train global predictive AI models for use by the services and features to which you have access
- Improve the services and features to which you have access
- Conduct research into and development of new services and features

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note This data sharing setting doesn’t affect Salesforce’s zero-data retention (ZDR) policy with third-party Large Language Models (LLMs).

Opting in allows you to:

- participate in pilot programs
- get early access to Agentforce and Einstein features
- improve the relevance of search results for terms that are specific to your Salesforce org or to your industry, and
- contribute to ongoing Salesforce efforts to improve certain products or services enabled in your Salesforce org.

## Government Cloud or Organizational Consent

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Starting Feb, 2026, all Government Cloud customers were opted out by default.

Customer data access is allowed by default unless your organization:

- uses Government Cloud, or
- has decided to opt out, or has previously opted out, of sharing Customer Data with Salesforce.

If you get a read-only page, then your organization either uses Government Cloud or has opted out by some other means. In either case, you can’t turn it on.

## Scope of Opting Out

Opt out applies to data use in the following features and services:

- Einstein Activity Capture
- Einstein Article Recommendations
- Einstein Bots
- Einstein Generative AI for Service
- Einstein Generative AI for Sales
- Einstein Generative AI for Commerce
- Einstein Case Classification / Case Wrap-up
- Einstein Conversation Mining
- Einstein Reply Recommendations
- Einstein Deal Insights
- Einstein Prediction Builder (both as a Service and as a feature of Tableau CRM Plus)
- Einstein Opportunity Scoring
- Einstein Recommendation Builder
- Einstein Search
- Einstein Search for Knowledge
- Einstein Vision & Language
- Sales Engagement
- Marketing Cloud Account Engagement Einstein / Marketing Cloud Account Engagement Advanced
- Sales Cloud Einstein
- Salesforce Inbox
- Service Cloud Einstein
- Services and features branded as Agentforce
- Services and features that use Hybrid Search or Search Actions

## Manage Consent for Data Sharing

1. From Setup, in the Quick Find box, enter Einstein Setup, and then select Einstein Setup. Make sure that Einstein Setup is turned on in your org.
2. From Setup, in the Quick Find box, enter Opt Out of Customer Data Access, and then select it.
    
    ![In Setup, turn Customer Data Sharing with Salesforce on or off](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/generative_ai_consent_optout.png)
3. If allowed, turn consent on or off.

## What Happens If You Opt Out

If you turn off Salesforce access to Customer Data in your org, no Salesforce employee will view your Customer Data outside of a support case, a pilot, or as otherwise described in your legal agreements.

Opting out of data sharing can have these impacts:

- Your org won’t be able to participate in pilot programs or get early access to Agentforce and Einstein features.
- Search results can be less relevant for terms specific to your Salesforce org or to your industry.
- Your org won’t contribute to ongoing Salesforce efforts to improve certain products or services enabled in this org.

## Learn More

- [Einstein and Data Usage](https://help.salesforce.com/s/articleView?id=xcloud.admin_einstein_features_data_usage.htm&type=5&language=en_US)
- [Salesforce Einstein: Global Opt-out Process](https://help.salesforce.com/s/articleView?id=000384050&type=1&language=en_US) (off-line alternative to this process)