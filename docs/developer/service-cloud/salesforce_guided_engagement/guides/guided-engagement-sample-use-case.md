---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f719065c2f8411cc519ab44e6b24e47534bd0bba2984923d8a5d5568e396ee07
title: Lightning Flow for Service Example Use Case
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce_guided_engagement/guides/guided-engagement-sample-use-case.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-sample-use-case.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2e5fc87b295bcbb97d25157ca723d52bc1fb7bd42221c12f7f9df302642696f
products:
  - Service Cloud
---

# Lightning Flow for Service Example Use Case

Lightning Flow for Service can help your agents follow consistent procedures when a customer calls or a support issue comes in. You can associate actions with a new record, such as a case or contact record, and show agents a to-do list for the record page.

Let’s look at a fictional Service Cloud customer. Awesome Bank employs 20 agents who handle loan applications. Typically, agents get calls from potential customers applying for a new loan. Agents also take calls from customers that have started the application process online on the bank’s Experience Cloud site.

When a customer’s call is routed to the appropriate agent based on the loan type, the agent completes the loan application in the following way.

1.  The agent verifies the loan type and gathers basic information, such as the customer’s name and phone number.
2.  The agent requests information that’s needed to obtain the customer’s credit score. Obtaining the credit score is a required step.
3.  The agent follows a series of other steps to process the loan application.
4.  When the application is processed successfully, the agent submits it for approval.
5.  When the loan application is approved, the loan is sent for disbursement.
6.  The agent wraps up the loan application process, and logs the call.

Meet Cyrus, the service team leader. He’s in charge of the customer service department and is looking at ways to improve agent efficiency. He wants to streamline the following.

-   Common steps that are applicable to all loan types
-   Unique steps specific to the loan type
-   A standardized way for agents to complete steps that have been started before, such as when a customer starts an application online and later calls to complete it

In addition, Cyrus wants agents to suggest extra products and services to qualified customers. He approaches Maria, the service admin in charge of Salesforce applications for Awesome Bank. With Lightning Flow for Service, Maria can provide Awesome Bank agents:

-   A method of presenting agents with recommendations, such as a next step or customized offer
-   A dynamic set of flows and quick actions associated with the record so that agents can see which steps to complete
-   A simple way for agents to resume paused flows for a record, such as flows that customers have started on an Experience Cloud site page and then paused
-   An easy way for agents to find another step based on customer needs
-   A means of seeing which actions have been started and completed on a record
-   A reminder for agents to complete screen flows that are required, like the credit score check

After Maria creates flows and quick actions, she can choose from several methods to set up Lightning Flow for Service. All the methods create RecordActions so that Maria can present a list of steps to agents.

-   [Associate Actions to Records with a Deployment](https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-setup-associate-deployment.md)
-   [Associate Actions to Records with Process Builder](https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-setup-process-builder.md)
-   [Associate Actions to Records with SOAP](https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-setup-process-soap.md)
-   [Associate Actions to Records with Apex](https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-setup-process-apex.md)

Maria decides to configure an Actions & Recommendations deployment in Setup. A deployment lets her set up the component from the user interface rather than using code. She can specify which channel-specific actions appear on which record pages, and give her agents step-by-step guidance. Best of all, she can display special offers that result from applying Next Best Action strategies to a set of recommendations.

**note:** To show recommendations from Next Best Action strategies, use a deployment or API. Process Builder lets you show flows and quick actions on record pages when there’s a trigger condition.

**See Also**  


-   [Implementing the Example Use Case](https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-sample-implementation.md)
-   [Trailhead module: Lightning Flow for Service](https://trailhead.salesforce.com/en/content/learn/modules/service_lightning_flow_for_service)
