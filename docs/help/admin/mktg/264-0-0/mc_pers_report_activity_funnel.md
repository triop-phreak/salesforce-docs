---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25bccdf7e768b9f7ae92ae4a0a9315152c6cc615e9d8d72738cf15819f85f0e8
title: Funnels Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_report_activity_funnel.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_report_activity_funnel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d01c2ddb3714cb6c872ee17ab5e932a92007bb10a10eb9c6400e5d6e85ccd7ba
description: Use the Funnels report to view the stages or steps your visitors take, and the order in which they take them, based on a series of actions. When you configure a funnel, you select and order the actions that a user takes to move through the funnel.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Funnels Report

Use the Funnels report to view the stages or steps your visitors take, and the order in which they take them, based on a series of actions. When you configure a funnel, you select and order the actions that a user takes to move through the funnel.

The primary objective of the funnel report is to show the progression of individuals through the Personalization platform using selected actions, treating them as stages within a process. The report isn’t designed to count the number of times a specific action is performed.

Common funnel reports include progressive activities (or stages) associated with customer interactions. For example, a customer can:

Search for a product → View the product → Add the product to the cart → Purchase the product

![Funnel report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_report_activity_funnels.png)

Two optional requirements enable you to control funnel interactions for customers who meet certain criteria.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:23.474178403755868%">
        <col style="width:76.52582159624413%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50049e55">Setting</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50049e58">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d50049e55 ">User returns to the 1st action, even when the funnel has not been
            completed</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50049e58 ">
            <p>Defines how Personalization counts actions for individuals who return to the
              initial funnel action without completing the funnel.</p>
            <p style="margin-bottom:0;">If an individual performs one or more actions, but leaves before completing
              the funnel, Personalization counts the actions individually. When this
              option is not selected (the default), and the individual restarts the
              funnel, Personalization doesn’t recount any already-completed actions. When
              this option is selected, and the individual restarts the funnel,
              Personalization counts all actions again and increments the values for each
              stage.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d50049e55 ">User has been in the funnel for more than 30 minutes</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50049e58 ">
            <p>Enables you to limit tracking for individuals who have been in the
              funnel for more than 30 minutes.</p>
            <p style="margin-bottom:0;">When this option is not selected (the
              default), Personalization continues tracking individuals, regardless of how
              long they are in the funnel. When this option is selected, if the individual
              hasn’t completed all funnel steps in 30 minutes, Personalization resets the
              individual’s progress to the start of the funnel.</p>
          </td>

        </tr>
      </tbody>
    </table>

When interpreting funnel results, keep the following considerations in mind.

- The funnel report shows where individuals primarily enter and exit the funnel. It isn’t intended to report action counts. The values in the funnel report don’t align with the actions report, which tracks activity organized by actions recorded in the dataset.
- A user can enter a funnel at any stage. Personalization counts the funnel as completed for any user who finishes the final funnel stage, even when users don’t complete all previous funnel stages, or they completed them out of order.
- When an individual completes the funnel, the count starts over for that individual. However, previous counts for that individual aren’t removed.
- Selected time ranges and checkbox options can influence the data displayed.
- Personalization remembers individuals, even if they leave a funnel and reenter at a later date. As a result, Personalization can count an individual entering one stage on one date, and entering different stages on different dates. Depending on how you set the date range filter, this kind of scenario can complicate data interpretation.
- An individual's activity in a funnel represents that individual's journey. Unless an individual completes the funnel, or the funnel count restarts, all actions are grouped and counted as the same instance. For example, if an individual adds a product to a cart on two separate occasions, without checking out and completing the funnel, Personalization treats the add to cart action as one instance.
- The colored bars in the report provide information about individual transition from one stage to the next. For example, a green bar shows how many individuals entered a stage. A red bar shows how many individuals left a stage but didn’t progress to the next stage. A blue bar shows how many individuals continued to the stage from a previous stage.

#### See Also

- [Report Categories](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_report_categories.htm&release=264.0.0&type=5 "Marketing Cloud Personalization provides reports that cover a number of categories. These reports provide metrics about user-focused activities, results and goal completions, customer visits and engagement, and metrics to help manage your Marketing Cloud Personalization product consumption.")
- [How to Access Reports](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_report_access.htm&release=264.0.0&type=5 "Access Personalization reports to view sophisticated yet easy-to-understand analytics, statistics, and attribution metrics. By default, Personalization shows the Reports Dashboard as the first page.")