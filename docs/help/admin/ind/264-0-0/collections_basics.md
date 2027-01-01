---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43fef4a73d4d9792a11c9d04296acf9981ea0d0fe718233f20e6abe249bbbdc8
title: Collections and Recovery Basics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_basics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_basics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0c9f6eee5e05b4d77534923bc114427f8081ec0f7ff5bddb6eb0b2c582b01fd
description: Get to know the key elements of Collections.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Collections and Recovery Basics

Get to know the key elements of Collections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

## User Personas in Collections

- Collections Specialist: Frontline staff responsible for contacting borrowers or collection customers. Makes phone calls, sends emails, and negotiates payment plans with borrowers. A collections specialist’s main goal is to achieve high recovery rates, maintain professionalism, and adhere to company policies and legal guidelines.
- Collections Manager (also known as Collections Supervisor): Oversees the entire collections process and team. Develops collection strategies, assigns collection plans to collections specialists, monitors performance, and ensures compliance with regulations. A collections manager’s main goal is to optimize resource allocation, improve collection efficiency, and increase the likelihood of successful debt recovery.

## Promise to Pay

A promise to pay is a commitment by the delinquent borrower or customer to pay the overdue amount by a certain date. The Create Promise to Pay prebuilt action is shipped with the Collections feature. A collections specialist can trigger this action from a collection plan record details page to obtain a promise to pay commitment from a customer and to record details, such as the choice between full or partial payment, payment schedule, and whether the payment involves a single or multiple transactions. This action creates the payment schedule and payment schedule items according to the customer’s promise to pay details.

## Collection Plan Segment

A collection plan segment is a categorized group of debtors or collection accounts that share similar characteristics, such as the overdue amount, the type of debt, the length of delinquency, or the expected likelihood of recovery. These segments help collection managers tailor their strategies and prioritize their efforts more effectively, making debt collection more targeted and efficient.

There are various approaches to determine a segment for a collection plan. For example, you can determine a segment based on days past due.

- 0—30 days: An early stage in the collection process and the collection activities in this segment typically involve sending emails, and making reminder calls.
- 31—60 days past due: A middle stage in the collection process and the collection activities in this segment typically involve more frequent and assertive communication.
- 61—90 days past due: The last step in the collection process. This stage usually involves sending formal letters, threats of legal action, or referring the debt to a recovery agency.
- 90+ days past due: The collection activities in this segment typically involve legal action or intensive recovery efforts.

The Collections feature includes the prebuilt event orchestration procedure, DetermineCollectionPlanSegment. This procedure helps you automatically update the collection plan segment for collection plan records in bulk. The procedure references various prebuilt Business Rules Engine components, such as context definition, decision matrix, and actionable event orchestration expression set. Clone and configure these components according to your business needs.

## Direct Debit Request

The MuleSoft integration helps your collections specialist request a direct debit to the core banking system with a bulk action called Request Direct Debit. When a mandated direct debit fails, the account enters a collections list due to an outstanding balance. The Request Direct Debit action on an actionable list page helps collections specialists quickly request a new debit from the customer’s account, helping to expedite the collection process and improve overall cash flow.