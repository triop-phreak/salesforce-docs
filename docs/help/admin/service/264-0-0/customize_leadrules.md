---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47c89fc8bc7acc6ce8d03815730a843f3d53d28ac5e86797fd9575df4ddffaf3
title: Guidelines for Assignment Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/customize_leadrules.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.customize_leadrules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5d7ec9c5304b54b8e88b9ce93525235f33d497a9218febe7fdf84e01e899e27
description: Assignment rules automate your organization’s lead generation and support processes. Use lead assignment rules to specify how leads are assigned to users or queues. Use case assignment rules to determine how cases are assigned to users or put into queues.
products:
  - Service Cloud
release: "264"
---
# Guidelines for Assignment Rules

Assignment rules automate your organization’s lead generation and support processes. Use lead assignment rules to specify how leads are assigned to users or queues. Use case assignment rules to determine how cases are assigned to users or put into queues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d18812e58">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18812e58 ">To view assignment rules:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18812e58 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18812e58 ">To create or change assignment rules:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18812e58 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

## Planning for Assignment Rules

To get started with assignment rules, consider these questions.

- Analyze how you would like your cases assigned. How do you route cases to the appropriate service rep? Are products or product versions a factor? Define your case assignment hierarchy.
- Decide whether cases are assigned to users, queues, or a mixture of both. Do your users choose cases from a pool? Case queues allow queue members to take ownership of the cases within the queue. What queues do you need and which users are assigned to those queues?
- Decide what case attributes determine which user gets the case. If you route cases based on their level of support, are you collecting that information when a case is created?

To create an assignment rule, from Setup, enter Assignment Rules in the Quick Find box, then select **Lead Assignment Rules** or **Case Assignment Rules**.

## Considerations

- Lead assignment rules can assign leads regardless of whether leads are created manually, are generated from Web-to-Lead forms, or are imported using the Data Import Wizard.
- Case assignment rules can assign cases regardless of how cases are created. Cases can be created manually or automatically using Web-to-Case, Email-to-Case, the Self-Service portal, the Customer Portal, Outlook, or Lotus Notes.
- Organizations typically use one rule for each overall purpose. For example, use one lead assignment rule for importing leads and use a different lead assignment rule for web-generated leads. Or use one case assignment rule for standard use and one case assignment rule for holiday use. For each rule type, only one rule can be in effect at any time.
- Your organization can have one case assignment rule active at a time. A case assignment rule can contain up to 3000 rule entries, including 300 formula rule entries, which contain the conditions a case must meet to be assigned to a designated assignee. A case assignee can be a user or a queue.
- If your organization has a private [sharing model](https://help.salesforce.com/s/articleView?id=service.cases_customize_shar_model.htm&language=en_US), you can use case queues to give departments or teams access to cases. For example, if you have one support teams for hardware and another for software, create a case queue for each team. Then, give access to the cases in that queue by making each team member a member of the appropriate queue. For example, only the representatives in the software team can view or take ownership of the cases relating to software. Users can also assign cases to queues manually when editing the case.

## Sample Assignment Rule

Each rule consists of multiple rule entries that specify exactly how the leads or cases are assigned. For example, your standard case assignment rule can have two entries: cases with “Type equals Gold” are assigned to the “Gold Service” queue, and cases with “Type equals Silver” are assigned to the “Silver Service” queue.

This case assignment rule assigns a case to a specific queue based on the account rating:

Rule Name — Hot Account Assignment

Rule Entries:

  
| Order | Criteria | Assign To |
| --- | --- | --- |
| 1 | ISPICKVAL(Account.Rating, "Hot") | Tier 1 Support Queue |
| 2 | OR( ISPICKVAL(Account.Rating, "Warm") , ISPICKVAL(Account.Rating, "Cold") ) | Tier 2 Support Queue |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip Create an inactive assignment rule designed for routing cases during a holiday shutdown period or special company break. You can quickly set this assignment rule to active temporarily during the holiday period, and switch it back when you’re ready to activate your standard assignment rule.

#### See Also

- [Set Up Assignment Rules](https://help.salesforce.com/s/articleView?id=service.creating_assignment_rules.htm&release=264.0.0&type=5 "Define conditions that determine how leads or cases are processed. The rules assign leads and cases to the specified user or queue.")
- [View and Edit Assignment Rules](https://help.salesforce.com/s/articleView?id=service.editing_assignment_rules.htm&release=264.0.0&type=5 "View and update your assignment rules to meet your business needs.")