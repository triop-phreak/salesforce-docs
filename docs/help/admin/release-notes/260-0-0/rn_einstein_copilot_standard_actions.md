---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d7728f0dd315ce25d067d0196bee002b1858d523a62972d907fb99fe1cdf751
title: New and Changed Standard Agent Topics and Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_copilot_standard_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_copilot_standard_actions.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b65778ec751e7b38ba512b16f8d8313e0e2983f18fc7afde16001eb1cf9f2d5a
description: Quickly add powerful functionality to an agent with new and changed standard agent actions and topics.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Changed Standard Agent Topics and Actions

Quickly add powerful functionality to an agent with new and changed standard agent actions and topics.

Availability of standard agent topics, actions, and related prompt templates or flows can vary by edition and license.

## March ‘26

Updated Availability: Scheduling Agent

The Scheduling Agent is now available in Agentforce Studio for both inbound and outbound conversations. However, we still recommend building new agents in the legacy Agentforce Builder until further notice.

## February ‘26

New Topic: [Marketing Cloud: Campaign Preview Refinement](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_campaigns_agent.htm&release=260&type=5&language=en_US)

Helps marketers refine their campaign preview, which is part of the brief. They can refine structure and message content before saving the campaign.

This topic includes one new action.

- [Refine Campaign Preview](https://help.salesforce.com/s/articleView?id=ai.agent_ref_refine_campaign_preview.htm&type=5&language=en_US): Refines and replaces the campaign preview steps for a specific brief based on user input.

Updated Topic: Marketing Cloud: Campaign Planning

Helps marketers create, generate, and save marketing briefs, campaign previews, and campaigns as well as analyze campaigns. It supports multi-channel campaigns, including email and SMS.

This topic includes updates to four actions.

- [Draft a Campaign Brief](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_a_campaign_brief.htm&type=5&language=en_US): A follow up action has been added for the user to create the brief. A user can also create a brief from a file in Salesforce Files.
- [Save Campaign Brief](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_save_campaign_brief.htm&type=5&language=en_US): A follow up action has been added for the user to generate the campaign.
- [Draft a Campaign Preview](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_a_campaign_from_brief.htm&type=5&language=en_US): To support the campaign preview that is generated as part of the brief, this action now creates a series of campaign messages, or steps, such as email or SMS. This action’s name was updated from “Create a Campaign from a Brief” to “Draft a Campaign Preview.”
- [Save Campaign](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_save_campaign.htm&type=5&language=en_US): This action now uses the brief record ID to create draft campaign components.

This topic includes two new actions.

- [Identify Business Unit](https://help.salesforce.com/s/articleView?id=ai.agent_ref_identify_business_unit.htm&type=5&language=en_US): Finds and returns a list of Marketing Cloud business units (BUs) for the current user. This action permits the user to select a BU for the session such that subsequent marketing actions maintain proper access to data spaces and content workspaces.
- [Generate Campaign Insights](https://help.salesforce.com/s/articleView?id=ai.agent_ref_generate_campaign_insights.htm&type=5&language=en_US): Generates insights based on engagement and performance data of a specific marketing campaign.

## January '26

Updated Topic: Appointment Management for Field Service

This topic is included in the Scheduling template and the Agentforce Service Agent template.

To enable sending a confirmation email to customers for their requests to cancel, book, or reschedule an appointment, two new subflows were added to the Field Service: Cancel Appointment and Field Service: Schedule Appointment flows.

- Field Service: Send Confirmation to Customer
- Field Service: Format Service Appointment Time for Display

To make sure that Agentforce verifies that an appointment is eligible for scheduling changes, these actions were updated.

- [Cancel Appointment for Field Service](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_cancel_appointment.htm&type=5&language=en_US)
- [Get Appointment Time Slots for Field Service](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_appointment_time_slots.htm&type=5]&language=en_US)
- [Schedule Appointment for Field Service](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_schedule_appointment.htm&type=5&language=en_US)
- [Update Appointment Times for Field Service](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_update_appointment_times.htm&type=5&language=en_US)

To make sure that the agent can resolve relative date expressions, such as ‘today’ and 'tomorrow', a new action was added to the topic.

- [Get Current Time for Field Service](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fieldservice_get_current_time.htm&type=5&language=en_US)

New Topic: ESG Data Collection

Engage with multiple stakeholders and collect environmental, social, and governance (ESG) information.

This topic includes these new actions.

- [Get Vehicle Asset Emission Source Data](https://help.salesforce.com/s/articleView?id=ai.agent_ref_nzc_get_vehicle_asset_emission_source_data.htm&language=en_US): Answers questions related to the company's ESG data by retrieving data from vehicle assets and returns a list of vehicleAssetEmssnSrcData objects.
- [Get Sustainability Stakeholder Data](https://help.salesforce.com/s/articleView?id=ai.agent_ref_nzc_get_sustainability_stakeholder_data.htm&language=en_US): Answers questions related to the stakeholders in the company's ESG data by retrieving stakeholder data related to the stakeholder’s role for the reference object associated with this stakeholder.
- [Manage Sustainability Task Group](https://help.salesforce.com/s/articleView?id=ai.agent_ref_nzc_get_manage_sustainability_task_group.htm&language=en_US): Manages a sustainability task group by sending follow-up emails to stakeholders with incomplete tasks in an existing sustainability task group.
- [Get Sustainability Task Group Data](https://help.salesforce.com/s/articleView?id=ai.agent_ref_nzc_get_sustainability_task_group_data.htm&language=en_US): Answers questions related to the task groups in the company's ESG data.
- [Create Sustainability Task Group](https://help.salesforce.com/s/articleView?id=ai.agent_ref_nzc_create_sustainability_task_group.htm&language=en_US): Creates a sustainability task group by notifying sustainability stakeholders about ESG data collection activities.

New Topic: FinServ Package Wealth Advisor Client Meeting Preparation (Managed Package)

Help wealth advisors gather, review, and organize client details to prepare for a client meeting.

This topic includes these new actions.

- [FinServ Package Summarize Financial Details](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_summarize_financial_details.htm&language=en_US): The Summarize Financial Details action provides wealth advisors with a real-time summary of a household and person account’s financial profile within Salesforce Financial Services Cloud.
- [FinServ Package Summarize Financial Goals](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_summarize_goals.htm&language=en_US): The Summarize Financial Goals action finds and retrieves financial goals records based on user input. This action provides a real-time summary of a household and person account’s financial goals within Salesforce Financial Services Cloud.
- [FinServ Package Summarize Portfolio Performance](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_summarize_portfolio.htm&language=en_US): Provide wealth advisors with real-time summary of an account’s financial profile within Salesforce Financial Services Cloud.

New Topic: FinServ Package Wealth Advisor Client Post Meeting Follow Up (Managed Package)

Help wealth advisors manage post meeting tasks by creating financial goals, and life events. Structure and organize meeting notes.

This topic includes these new actions.

- [FinServ Package Create Financial Goal](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_create_goal.htm&language=en_US): Collect the account ID, status, type, target value, target date and name. Create a financial goal for the account.
- [FinServ Package Create Life Event](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_create_life_event.htm&language=en_US): Collect the account ID, name, date and type. Create a life event related to the account.
- [FinServ Package Extract Financial Goals](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_extract_goal.htm&language=en_US): Extract financial goals from meeting notes. Identify financial goals, types, statuses, target values, and target dates for wealth management advisors.
- [FinServ Package Extract Life Events](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_extract_life_events.htm&language=en_US): Extract life events from meeting notes. Identify life events, types, and dates for wealth management advisors.
- [FinServ Package Structure Financial Advisor Meeting Notes](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_structure_meeting_notes.htm&language=en_US): Structure and organize meeting notes. Identify the key client details, needs, concerns, and next steps for a follow-up meeting.

New Topic: [Manage Gift Commitments (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_improve_the_donor_experience_with_an_agent.htm&release=260&type=5 "Give your donors the power to instantly manage their own recurring gifts by using an Experience Cloud site. The Donor Support Agent (beta) helps donors to handle common requests like changing a recurring gift’s amount and frequency. Free up your staff’s time to focus on building relationships while providing donors with the fast, modern experience that they expect.")

Fulfill donor requests to modify, pause, resume, or close their existing gift commitments or recurring donations.

This topic includes these new actions.

- [Agent Action: Close Gift Commitment](https:///s/articleView?id=ai.agent_ref_fundraising_close_gift_commitmenhelp.salesforce.comt.htm): Close a gift commitment by updating the status of all unpaid and failed transactions to Closed.
- [Agent Action: Manage Recurring Gift Commitment](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fundraising_manage_recurring_gift_commitment.htm&language=en_US): Pause, resumes or update the amount on a recurring gift commitment.

New Action: [Match Volunteers to Shifts](https://help.salesforce.com/s/articleView?id=ai.agent_ref_volunteer_mgmt_match_volunteers_to_shifts.htm&language=en_US)

The Match Volunteers to Shifts action finds suitable volunteers to fill open shifts based on the time, location, and qualification requirements. The output of this action can be compiled into a list of potential volunteers to be contacted to sign up for the open shift.

New Topic: [Account Performance](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_agentforce_topic_account_performance.htm&language=en_US)

Summarize an account's financial health, retrieve total revenue, analyze performance metrics, and identify top-selling and bottom-selling products within a specified time period. Help users quickly understand sales trends and financial metrics of an account.

This topic includes these new actions.

- [Get Retail Execution Account Performance Data](https://help.salesforce.com/s/articleView?id=ai.agent_ref_cg_get_account_performance.htm&language=en_US): Calculates total revenue, minimum and maximum order values, and identifies top N% and bottom N% selling products based on order quantities.
- [Get Retail Execution Orders By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_cg_get_orders_by_account.htm&language=en_US): Gets order information, including order header details and corresponding detailed order item data for each order of the account.

New Topic: [Account Compliance](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_agentforce_topic_account_compliance.htm&language=en_US)

Analyze store compliance by using past visits, audits, and customer tasks to identify ongoing retail execution issues and gaps. Help users track consistency and adherence to promotional, shelf, and display standards.

This topic includes these new actions.

- [Get Retail Execution Visits By Account:](https://help.salesforce.com/s/articleView?id=ai.agent_ref_cg_get_visits_by_account.htm&language=en_US) Get  completed visits for the account based on the preconfigured visit types in Retail  Execution.
- [Get Retail Execution Customer Tasks By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_cg_get_customer_task_by_account.htm&language=en_US): Get customer tasks that are ready or released for an account optionally within a date range.

New Topic: [Last Visit Summary](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_agentforce_topic_last_visit.htm&language=en_US)

Get a summary of the most recent store visit, including key activities, compliance outcomes, overdue tasks, and associated order data. Help users streamline visit closure and follow-up activities by providing a snapshot of the most recent account interaction.

This topic includes these new actions.

- [Get Retail Execution Customer Tasks By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_cg_get_customer_task_by_account.htm&language=en_US): Get customer tasks that are ready or released for an account optionally within a date  range.
- [Get Retail Execution Visits By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_cg_get_visits_by_account.htm&language=en_US): Get completed visits for the account based on the preconfigured visit types in Retail  Execution.
- [Get Retail Execution Orders By Visit](https://help.salesforce.com/s/articleView?id=ai.agent_ref_cg_get_orders_by_visit.htm&language=en_US): Get order information, including order header details and corresponding detailed line-item (order item) data for each order of the visit.

New Topic: [Product Upsell](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_agentforce_topic_product_upsell.htm&language=en_US)

Summarize product recommendations, personalized sales pitches, and out-of-stock (OOS) analysis based on account history and visit notes. Help users identify growth opportunities and customize their product pitch while in the store.

This topic includes these new actions.

- [Get Retail Execution Visits By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_cg_get_visits_by_account.htm&language=en_US): Get  completed visits for the account based on the preconfigured visit types in Retail  Execution.
- [Get Retail Execution Orders By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_cg_get_orders_by_account.htm&language=en_US): Gets order information, including order header details and corresponding detailed order item data for each order of the account.

New Topic: B2C Commerce Coupon Management

Help shoppers manually apply coupons to the cart and clearly display complex discounts. This topic uses the existing [Get B2C User Access Token](https://help.salesforce.com/s/articleView?id=ai.agent_ref_b2c_get_user_access_token.htm&language=en_US) action and a new action.

- [Configure Your Agent to Apply Coupon to B2C Cart](https://help.salesforce.com/s/articleView?language=en_US&id=cc.b2c_shopping_agent_apply_coupon_to_b2c_cart.htm): Applies the specified coupon code to the B2C Commerce cart to calculate the discount.

New Action: [Get Rule-Based Product Recommendations](https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_rule_based_product_recommendations.htm&type=5&language=en_US)

The Get Rule-Based Product Recommendations agent action returns recommended products for a quote based on configuration rules in Product Catalog Management (PCM). The action evaluates the products already added to a quote, applies relevant recommendation rules, and returns a list of up to five recommended product IDs and names that can be used in Product Selection workflows in Agentforce.

New Topic: [Billing Inquiries](https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_billing_inquiries.htm&type=5&language=en_US)

Use Agentforce to help internal teams quickly access and understand key billing information. The Billing Inquiries topic responds to questions about account balances, payment plans, upcoming payment dates, invoice details, and downloadable invoice documents. Users can ask about an account or a specific invoice, and the agent automatically identifies the right billing flow to run. The topic consolidates information from Agentforce Revenue Management Billing so teams can resolve billing questions efficiently and confidently.

This topic includes these new actions.

- [Get Account Balance](https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_account_balance.htm&type=5&language=en_US): The Get Account Balance agent action retrieves a customer’s billing balance for a specific account. It summarizes posted invoices, credits, debits, payments, and refunds to provide a clear view of the net amount due. This action supports quick, conversational inquiries about what a customer currently owes.
- [Get Next Due Payment](https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_next_due_payment.htm&type=5&language=en_US): The Get Next Due Payment agent action identifies the next upcoming payment for an account. It returns the earliest due date and the total amount due on that date. This action helps teams answer questions about what customers need to pay next.
- [Get Payment Plan Details](https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_payment_plan_details.htm&type=5&language=en_US): The Get Payment Plan Details agent action returns the payment installment schedule for an invoice. It lists each payment amount, date, and status so teams can explain how an invoice will be paid over time.
- [Get Latest Invoice and Document PDF](https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_latest_invoice_and_document_pdf.htm&type=5&language=en_US): The Get Latest Invoice and Document PDF agent action retrieves the most recent posted invoice for an account and provides access to its document. This includes a link to download the invoice PDF when available. The action supports common requests such as viewing the latest bill or accessing the corresponding document.