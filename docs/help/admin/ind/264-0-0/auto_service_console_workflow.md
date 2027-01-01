---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d77189999c25cc5a4d25920d26c18c7078d9962e66d3ecaed1bff0136f027475
title: Respond to Callers with the Service Console for Automotive
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_service_console_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_service_console_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 663777eb1b3ef77e5826bed214177c451e1fb8df2f3a4556ce8aaab77f0416b2
description: A customer service representative (CSR) can use Service Console for Automotive when they receive a call from a dealer or end customer.
products:
  - Automotive
release: "264"
---
# Respond to Callers with the Service Console for Automotive

A customer service representative (CSR) can use Service Console for Automotive when they receive a call from a dealer or end customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

When a customer calls the service center of an original equipment manufacturer (OEM), a CSR verifies the credentials of the customer by asking them preset questions from the Identity Verification flow. After the flow verifies the customer, the CSR is automatically directed to the console page that is open for the customer’s Contact record. Alternatively, the CSR can directly open the Contact record and go to the console page. The verification flow also creates an Engagement Interaction record with the details of the call, the time, and the details of the customer and agent who were involved in the call.

![Service Console for Automotive](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_service_console_page.png)

On the console page, the CSR can view the Contact Details panel, and maintain a natural flow of conversation.

![Contact card in console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_contact_details.png)

On the Interaction Timeline panel, the CSR can track the previous engagements with the customer, and better understand the context of the interaction. The CSR can notice that the customer had called not long ago about their overheating engine. The CSR also gauges the customer’s neutral sentiment in that call and wants to turn it to a positive sentiment this time.

![Timeline in console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_timeline.png)

The CSR can dive into the specifics of the query by checking the related Vehicle, Case, and Order records on their respective related lists.

![Related lists in console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_snapshots.png)

The CSR sees an open case about the overheating engine. To learn more, the CSR opens the Case record as a subtab.

![Case opened from console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_case.png)

When the CSR understands the case, they search for a related Knowledge Article in the Knowledge panel.

![Knowledge articles on console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_knowledge.png)

After reading the relevant Knowledge articles, the CSR recommends the customer to set up a service appointment to get the customer’s engine checked. If the customer agrees, the CSR schedules a service appointment by launching the Service Appointment action from the Actions & Recommendations panel.

![Actions & Recommendations in console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_actions.png)

After scheduling the appointment, the CSR checks the Alerts panel to see if there are any critical activities related to the customer. Accordingly, the CSR informs the customer that the insurance of their vehicle expires in 15 days.

![Record alerts in console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_alerts.png)

With the Service Console for Automotive, the CSR gets a complete view of the caller, their activities, and their needs.

The CSR can preempt the customer’s queries and sentiment with the timeline and the related records. After understanding the query, the CSR can refer to the Knowledge Articles and quickly resolve the query by creating a service appointment. Finally, the CSR can check the record alerts and offer additional assistance by pointing out that the customer’s insurance expires soon. Service Console for Automotive is a powerful, all-in-one workstation for all service activities.

#### See Also

- [_Salesforce Help_: Set Up Service Console for Automotive](https://help.salesforce.com/s/articleView?id=ind.auto_set_up_service_console.htm&release=264.0.0&type=5 "Customer service representatives can use Service Console for Automotive to get a holistic picture of customers and their activities, effectively address customer requests, and earn their trust. Refine each step of the service journey to perfection with Service Excellence components: Identity Verification, Timeline, Record Alerts, Action Launcher, and Audit Trail.")