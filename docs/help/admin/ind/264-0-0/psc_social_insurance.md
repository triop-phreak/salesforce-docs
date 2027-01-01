---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aba81efda05e8bafffc09e23f0c69da7bf1289c6379475b0f68edbadc41190a
title: Social Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_social_insurance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_social_insurance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1cd2fd05f0ea9b2c52248ec5ce3e2560a6d98979282f55de7e200db2136f0a8
description: Define social insurance policies that help constituents who experience economic hardship. Enable eligible constituents to enroll into the policies and track contributions. Capture claims, claim items, and claim participants. Record the claim approval status and benefit eligibility, and assign benefits to constituents.
products:
  - Public Sector
release: "264"
---
# Social Insurance

Define social insurance policies that help constituents who experience economic hardship. Enable eligible constituents to enroll into the policies and track contributions. Capture claims, claim items, and claim participants. Record the claim approval status and benefit eligibility, and assign benefits to constituents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Publicly supported social insurance programs provide financial assistance and protection for constituents who experience life events that reduce their income or increase their expenses. For example, pensions provide income to retired individuals. Workers’ compensation provides replacement wages, medical treatment, and other benefits to employees who become injured or ill on the job. And Social Security provides retirement income to almost every American worker.

Employees, including self-employed individuals, typically fund social insurance programs through regular contributions such as paycheck deductions. In addition, employers contribute to some social insurance programs on behalf of their employees. Contribution to some social insurance programs, such as workers’ compensation, is mandatory.

Public Sector provides these objects to enable you to manage social insurance programs and administer social insurance benefits to constituents.

- Set up social insurance benefits programs by using the Program, Benefit Type, and Benefit objects.
- Use the Insurance Policy object to define social insurance policies. Manage enrollments by relating constituents’ person accounts to policies. Track contributions by using the Insurance Policy Transaction object.
- Capture compensation classes in the Worker Compensation Coverage Class object. Workers’ compensation classes represent the category of work that employees perform, such as welder, computer engineer, or sales executive.
- Use the Payment Request and Payment Request Line objects to capture required contributions that constituents or employers make to social insurance policies. For example, create a payment request for a pending contribution from an employer for a workers’ compensation policy.
- When constituents file claims, store details in the Claim object. Relate constituents to a claim by using the Claim Participant object. Use the Claim Item object to capture details of items related to a claim. After reviewing a claim, record its approval status in the Claim object.
- For approved claims, create a support plan by using the Care Plan object.

Circumstances can make it difficult for constituents to get the care or services they need. For example, an injured worker needs physiotherapy sessions but cannot commute to the healthcare facility because the injury limits their mobility. To address the care barrier, you can assign the worker physiotherapy sessions at home.

Public Sector provides these objects to help you identify care barriers.

- Define the obstacles or circumstances that make it difficult for constituents to get the care and services they need by using the Care Barrier Type object.
- Use the Code Set and Code Set Bundle objects to store diagnostic codes for medical conditions. Map care barrier types for medical conditions to the corresponding diagnostic codes.
- Capture details of an obstacle or circumstance that affects a particular constituent by using the Care Barrier object.
- Relate a care barrier to a constituent’s care plan by using the Care Plan Detail object.

Public Sector provides these objects to help you assign constituents benefits and goals to address their economic hardship and care barriers.

- Assign goals to constituents to track their progress by using the Goal Assignment object. Relate a goal assignment to a care barrier by using the Goal Assignment Detail object.
- Assign eligible benefits to constituents by using the Benefit Assignment object. To adjust the amount of the benefit, use the Benefit Assignment Adjustment object. Track the delivery of assigned benefits by using the Benefit Disbursement object.

- **[Get Started with Social Insurance in Public Sector](https://help.salesforce.com/s/articleView?id=ind.aps_social_insurance_admin_getting_started.htm&release=264.0.0&type=5)**  
    Implement Social Insurance to help your public sector organization manage social insurance benefits, claims, constituent access, and care and service providers. Configure guided claim flows, deploy the Discovery Framework template, and set up an Experience Cloud portal where constituents and employers can file and track claims. Use Public Sector standard objects to set up your program, process claims, deliver benefits, and track and monitor disbursements.
- **[Social Insurance Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_social_insurance_prerequisites.htm&release=264.0.0&type=5)**  
    Before you set up social insurance in Public Sector, complete the prerequisites.
- **[Social Insurance Claim Flows](https://help.salesforce.com/s/articleView?id=ind.psc_social_insurance_claim_flows.htm&release=264.0.0&type=5)**  
    Constituents can file claims for social insurance benefits through guided flows on your Experience Cloud site. They can provide the required details, upload supporting documents, and preview and submit their claims. They can also track the status of the claims on the site.
- **[Build a Social Insurance Experience Cloud Site in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_social_insurance_site.htm&release=264.0.0&type=5)**  
    Create an Experience Cloud site where constituents can file and track claims for social insurance benefits.