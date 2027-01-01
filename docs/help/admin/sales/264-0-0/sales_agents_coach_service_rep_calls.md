---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09be4427f60ccc3bd634b9055d227efc45e177f0c8eed70f80c1a7f6b0b16fc3
title: Preparing Your Service Reps to Handle Common Customer Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agents_coach_service_rep_calls.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agents_coach_service_rep_calls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 315f8e007d3f49934b8e04bb8d413071590c927bb1fe1ca4418b9ab792eb8bb8
description: View an example of how to customize the Sales Coach agent with a coaching scenario for customer service reps.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Preparing Your Service Reps to Handle Common Customer Calls

View an example of how to customize the Sales Coach agent with a coaching scenario for customer service reps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note This is an illustrative example to show how you can customize coaching scenarios. Test and validate any customization before deploying it in your org.

This example uses the Case object with a role-play subagent, feedback subagent, feedback action, and a prompt template.

## Business Use Case

Instead of passively shadowing calls, the customer service rep has a chance to practice troubleshooting with a customer on a common case issue. Similarly, you can also use the agent to upskill a rep to handle more advanced cases.

To achieve this use case, create a coaching scenario with the necessary components.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_example.png)

Example

```
Object: Case
Scenario Description: This is a role-play for Customer Service Representatives to prepare to help Customers with a common challenge. This scenario helps you practice handling challenging conversations while staying calm, clear, and solution-focused. It's important because how you respond in these moments directly impacts customer satisfaction and trust.
User Guidance: 
Did you clearly explain the common reasons a {common issue} might be occurring?
Did you demonstrate empathy and take ownership of resolving the issue?
Did you provide clear, relevant steps the customer could take to improve visibility or fix the issue?
Did you leave the customer with a sense of confidence and next steps?
Scenario type: Role-Play
Feedback Prompt:
Prompt Template Type: Sales Coaching
Inputs: Case, Transcript
```

```
You are a Manager for Customer Service Representative {!$User.FirstName}. They recently handled a customer support call regarding the [common customer issue]. The customer {!$Input:Case.SuppliedCompany} contacted support because they were not satisfied with the product. .
You need to help coach {!$User.FirstName} on how effectively they managed the support interaction, identified the root cause of the issue, and guided the customer to a resolution.
Here is additional relevant context about the case:
Case Status: {!$Input:Case.Status}
Priority of case: {!$Input:Case.Priority}
Reason for the case: {!$Input:Case.Subject}

Instructions:
Coach {!$User.FirstName} based on the support transcript and case details provided. Evaluate how well they addressed the customer's concern and how effectively they guided the customer through troubleshooting steps related to [common customer issue]. Use the SUPPORT_QUESTIONS below to inform your evaluation.
During job visibility support calls, a CSR should help the customer understand what factors may be creating the [common customer issue]and provide clear, actionable guidance to resolve the issue.
<SUPPORT_QUESTIONS>
Did the CSR clearly explain the common causes of [common customer issue]?
Did the CSR demonstrate empathy and take ownership of resolving the issue?
Did the CSR provide clear, relevant steps the customer could take to improve or fix [common customer issue]??
Did the CSR leave the customer with a sense of confidence and next steps?

# Overall Impression
Based on the transcript, state whether you believe the CSR successfully identified the cause of the issue and helped the customer take meaningful next steps. Directly quote the CSR’s words that influenced your assessment.
# Key Strengths
What did the CSR do well in terms of communication, ownership, and technical guidance? Include 2–3 sentences with specific examples of how the customer responded or how the CSR handled objections or confusion.
# Areas for Improvement
Where could the CSR have been more effective? Identify any missed opportunities to educate the customer or clarify next steps. Use transcript evidence to support your feedback.

# Additional Resources
Suggest any help documentation or information that might be relevant to the issue and the CSR should review that can be found on: [public help website or configure a retriever to reference content in the Data Library]]Write your response in second-person narrative, using "you" and "your" to speak directly to the CSR. Keep your feedback under 400 words and focus on clear, practical guidance that supports skill growth and excellent customer experience.
Here’s the Transcript: {!$Input:Transcript}
Now execute the coaching task.
```