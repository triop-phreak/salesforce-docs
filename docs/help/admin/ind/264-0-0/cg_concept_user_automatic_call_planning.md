---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e819827d94d7ee9731b41007c11496c60df15de284c3861328da0301ccd6496
title: Automatic Visit Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_user_automatic_call_planning.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_automatic_call_planning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccaa65acbf6c69e5b5a92ef173cbbc2003ed4a6665924404e2a30990035a3009
description: Plan automatic visits based on visit frequency.
products:
  - Consumer Goods
release: "264"
---
# Automatic Visit Planning

Plan automatic visits based on visit frequency.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note

If you use the Consumer Goods Cloud Enhanced Platform Data Model, or you aren't sure which data model your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note Check out this feature in Salesforce Go! Explore more content and discover related features. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

Frequency is the number of weeks between two automatically planned visits. For example, if you enter the frequency for a customer as 2, your sales reps visit the customer once every two weeks.

The automatic visit planning generates visits for a customer if:

- The sales rep is the manager of the account.
- The first day of the selected week is within the validity period of an active management relation.

Depending on the customer visit settings, if the planned visit date is different from the actual date, then the system creates multiple visits during the week.

Use customer visit settings for automatic visit planning. For each combination of management type and visit template, the system allows only one active customer visit setting for a period. While generating visits, the planning algorithm considers and maintains these settings for a customer:

- Planning mode
- Frequency of visits
- Start week and initial year
- Management type
- Time and day of the week
- Duration of visits
- Visit template
- Validity Period

Before creating a visit, to avoid duplicates, the automatic visit planning process verifies whether you created an automatic visit for the same day, user, visit template, and customer. If a manually-created visit exists for a user, the system creates an automatic visit that overrides the manually-created visit. Also, if you generate a visit on a non-working day of the user, the system selects the status of the visit as Unscheduled.

You can enable automatic visit planning if you fulfill these conditions:

- If the sales org of the visit and the automatic sales org wizard is the same
- If you added the user as a customer manager, and they have the requisite access permissions
- If the customer visit setting is valid for the visit creation date and has an active visit template

- **[Create Visits Automatically](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_create_calls_automatically.htm&release=264.0.0&type=5)**  
    You can plan automatic visits for the current week and the subsequent week.