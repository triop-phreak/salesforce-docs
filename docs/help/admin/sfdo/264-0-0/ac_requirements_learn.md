---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59415f47db588c5e37147c6685e0e6cf6d1191e158a4cedd206eab4ce2a93abf
title: Learn About Action Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ac_requirements_learn.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ac_requirements_learn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e6f9d9c7b8a0822a4e0a280d345d18d9c7b91c1aacf3b79917c8c6b2f3df791
description: Understand what Actions Plans are and how you can use them in Admissions Connect to define application requirements.
products:
  - Education
release: "264"
---
# Learn About Action Plans

Understand what Actions Plans are and how you can use them in Admissions Connect to define application requirements.

- **[What Are Action Plans?](https://help.salesforce.com/s/articleView?id=sfdo.ac_requirements_learn.htm&release=264.0.0&type=5)**  
    Admissions Connect uses Action Plans to define application requirements, such as core application details, transcripts, and letters of recommendation. In some cases, you create Action Plans for requirements that apply to a very specific type of applicant, like an international transfer student. But more often, a single requirement applies to multiple applicant scenarios, which means that a single Action Plan can be used for multiple applicants—you don't need to define it multiple times. An Action Plan for transcripts is an example of a requirement that works for nearly all students.
- **[How Are Action Plans Created?](https://help.salesforce.com/s/articleView?id=sfdo.ac_requirements_learn.htm&release=264.0.0&type=5)**  
    Action Plans and Action Plan Items are created from Action Plan Templates and Action Plan Template Items. Think of an Action Plan Template as the master copy of an Action Plan. When you assign an Action Plan, you specify the Action Plan Template to use and its details are applied to a unique instance of an Action Plan. That way, applicants can have their own instance of the master copy.
- **[How Do Action Plans Display Requirements?](https://help.salesforce.com/s/articleView?id=sfdo.ac_requirements_learn.htm&release=264.0.0&type=5)**  
    To display Action Plans in the Admissions Connect components, you create Application Material Mapping records for your Action Plan Templates and Action Plan Template Items. These mapping records specify the order in which the requirements display in the Application Checklist and Reviewer Application Reader components. The details you specify for each Application Material Mapping record depends on what you create. Just keep in mind that the mapping records determine how the requirements are displayed to your verifiers and reviewers.

## What Are Action Plans?

Admissions Connect uses Action Plans to define application requirements, such as core application details, transcripts, and letters of recommendation. In some cases, you create Action Plans for requirements that apply to a very specific type of applicant, like an international transfer student. But more often, a single requirement applies to multiple applicant scenarios, which means that a single Action Plan can be used for multiple applicants—you don't need to define it multiple times. An Action Plan for transcripts is an example of a requirement that works for nearly all students.

Each application requirement is an Action Plan with at least one or more child _Action Plan Items_. The Action Plan Items define a specific task or document. Action Plans are assigned to Application records to let admissions staff and applicants know what requirements must be completed and submitted. An Application can be assigned multiple Action Plans. A first-year applicant might have six Action Plans, and a transfer applicant only four. 

Let's look at a requirement to submit transcripts. The Action Plan is labeled Transcripts and has two child Action Plan Items labeled Unofficial Transcript and Official Transcript. This Action Plan would be one of many Action Plans assigned to an Application.

![Concept diagram showing an Action Plan for Transcripts (with child Action Plan Items for an Unofficial and Official Transcript) connected to an Application record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/concept_application_action_plan_dci.png)

## How Are Action Plans Created?

Action Plans and Action Plan Items are created from Action Plan Templates and Action Plan Template Items. Think of an Action Plan Template as the master copy of an Action Plan. When you assign an Action Plan, you specify the Action Plan Template to use and its details are applied to a unique instance of an Action Plan. That way, applicants can have their own instance of the master copy.

An _Action Plan Template Item_ can either be a Document Checklist Item or a Task. The Document Checklist Item and Task information is stored in _Action Plan Template Item Value_ records. These records act as staging records for the Task and Document Checklist Items since these objects don't have an equivalent of a master copy. When you create your Action Plan Templates in the app, you won't see any mention of Action Plan Template Item Value because it's all done behind the scenes.

Each Action Plan Template must have at least one Action Plan Template Item. You'll probably have Action Plan Templates with multiple Action Plan Template Items that are a mix of Document Checklist Items and Tasks. 

- _Document Checklist Items_ specify an application requirement as a document. These records allow applicants to upload documents, such as PDFs and images. _Document Types_ are used to identify the type of document that is uploaded.

- _Tasks_ specify an application requirement as data. These records allow you to collect and display field-level data for a specific object. Think of Tasks as the questions on your application or the form-field information you want answered, like date of birth and other basic applicant details. _Field sets_ define what fields to display, and _Application Material Type_ records map the Task to an Action Plan Item. You can even display related data records, such as an applicant's Education History records.

Here's how the Action Plan Template and Action Plan objects work together. 

![Concept diagram showing the details of an Action Plan Template and Action Plan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/concept_application_action_plan_template_details.png)

## How Do Action Plans Display Requirements?

To display Action Plans in the Admissions Connect components, you create Application Material Mapping records for your Action Plan Templates and Action Plan Template Items. These mapping records specify the order in which the requirements display in the Application Checklist and Reviewer Application Reader components. The details you specify for each Application Material Mapping record depends on what you create. Just keep in mind that the mapping records determine how the requirements are displayed to your verifiers and reviewers.

So here's how everything comes together. An applicant's Action Plan records are created from Action Plan Template records. The Action Plan Items that are Tasks display data and the Action Plan Items that are Document Checklist Items store documents, like PDFs. For each Action Plan Template and Action Plan Template Item record there's a matching Application Material Mapping record.

![Concept diagram showing the details of an Action Plan with connectors to Document Type and PDFs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/concept_application_action_plan_dci_details.png)

The status of Document Checklist Items and Tasks determines the status displayed in Admissions Connect components. For example, when an applicant uploads their transcripts and it's approved, the status of the Document Checklist Item updates in the app.

Now you're ready to [Plan Your Application Requirements](https://help.salesforce.com/s/articleView?id=sfdo.ac_requirements_plan.htm&release=264.0.0&type=5 "Your Application Material Mappings are the overall plan for how your Application requirements appear. Think of the mapping records as a table of contents for an Application. We recommend that you plan all of your application requirements before creating any Action Plan Template or Application Material Mapping records. A good plan will make your implementation go smoother and faster. A spreadsheet can be a great planning tool.")