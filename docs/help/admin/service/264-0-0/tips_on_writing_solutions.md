---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7097e824a3c32777520a3192b9ef49c00db109a8dc6ce7e7e0325056d4f55700
title: Tips on Writing Solutions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/tips_on_writing_solutions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.tips_on_writing_solutions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 143cd63bbceaa74fc361622f734aaeeb1106251bd9ee8801f19ff6da7e64cb0f
description: To assist users in solving their cases, it is important to write good solutions.
products:
  - Service Cloud
release: "264"
---
# Tips on Writing Solutions

To assist users in solving their cases, it is important to write good solutions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Reusable

- Include all facts and symptoms of the problem.
- Include any necessary analysis or troubleshooting ideas.
- Include a concise, accurate description of the cause and resolution of the problem.
- Include only one cause and one resolution per solution. If there are a number of steps to the resolution, number each step and put it on a separate line.
- Make sure the text is clear and in the language of the intended audience—both customer support users and your customers.
- Make sure the title properly describes the problem or question.
- Associate as many relevant solutions to a particular case as possible to increase the usefulness of the suggested solutions feature. Suggested solutions are found using a formula that automatically scores the relevancy of each solution to a particular case via the number of times the solution is related to similar cases.

Use a consistent format to ensure that all solutions are reusable. You can determine the best format for your organization, but make sure each solution contains a title, the symptoms of the problem, the cause of the problem, and the resolution to the problem.

## Findable

- Make sure the solution can be found by multiple troubleshooting paths and by different people who will describe problems in different ways.
- Make sure the solution is unique and can exist as a discrete piece of knowledge.
- Make sure the solution is meaningful to your organization and is worth sharing with your customers.
- Make sure the solution includes words that customers use so that when they log their own cases via the Self-Service Portal or the Customer Portal, the suggested solutions feature can return useful results based on word frequency. For example, if customers use the word “hub” for “router,” include “hub” in the solution to increase the likelihood of it being returned in the results of suggested solutions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)
    
    Note Starting with Spring ’12, the Self-Service portal isn’t available for new Salesforce orgs. Existing orgs continue to have access to the Self-Service portal.

## Technically Accurate

- Make sure the solution is accurate and up-to-date.
- Make sure the level of technical detail is appropriate for the intended audience.

## Sample Solution

This example provides a clear solution to a specific problem.

```
How do I change an account's billing information?

Problem–Users aren't sure how to change an account's billing information, such as the credit card number or payment type.
Solution–Change billing information in the active contract on the account.
1. Open an account by clicking its name on the Accounts home page or an Accounts related list.
2. Scroll to the Contracts related list and click Edit next to the active contract on the account.
3. Enter the correct billing information.
4. Click Save.
```

#### See Also

- [Create Solutions](https://help.salesforce.com/s/articleView?id=service.creating_solutions.htm&release=264.0.0&type=5 "You can create a solution from the sidebar or Solutions tab and while closing a case.")