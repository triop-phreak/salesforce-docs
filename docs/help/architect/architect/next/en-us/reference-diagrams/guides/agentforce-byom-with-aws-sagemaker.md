---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: bf1ad8fcbc442a793ac90a68e6d086bf5a9533dc176055c2645c3b791b663b93
title: Agentforce and AWS SageMaker BYOM System Landscape
collection: architect
version: next
locale: en-us
portal_url: https://docs.salesforce.com/architect/next/en-us/reference-diagrams/guides/agentforce-byom-with-aws-sagemaker.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/agentforce-byom-with-aws-sagemaker.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: ddb2fc4877a0e415e93d8d3252e231e9e7370adaa8f42db4b95b0e13cc2a8f83
products:
  - Reference Diagrams
  - Architect Site Content Repo
---
# Agentforce and AWS SageMaker BYOM System Landscape

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/landscapes/agentforce-byom-with-aws-sagemaker.webp" alt="agentforce + aws byom system landscape - an Agentforce agent invoking Amazon SageMaker models through the Einstein Platform and Einstein Trust Layer, grounded by Data 360 connections to Amazon Redshift and Amazon S3">

## Description

This system landscape diagram illustrates the strength of the Salesforce partnership with the Amazon Web Services (AWS) ecosystem. It depicts an architecture that combines the power of Agentforce and the Salesforce Platform with AWS data services and machine learning through Data 360 connections and the Einstein Platform. An external AWS SageMaker model is invoked by the Einstein Platform using the Bring-Your-Own-Model (BYOM) capability.

The primary use case shown is a Sales employee who needs to target marketing more effectively by analyzing customer click and web behavior alongside purchase history. To do so, the employee engages a custom-built Sales Targeting Agentforce Agent.

The solution is based on a traditional Salesforce implementation comprising the Salesforce Platform, Data 360, Agentforce, and the Einstein Platform. Agentforce hosts the conversational agents that Sales employees interact with, Data 360 serves as the data fabric that connects to external systems and harmonizes information, and the Einstein Platform provides the machine learning model invocation, governed by the Einstein Trust Layer. Together, these components reach beyond the platform's own boundaries into an external AWS environment where the organization's behavioral and transactional data lives.

Surrounding the core platform are the surfaces and tools employees rely on every day - Slack, the Lightning UI (Coworker and Workflows), Claude (Claudeforce), and AWS Quick. AWS Quick is an AI workspace built for work, and allows teams to use AI agents to research, analyze and act across Salesforce data and applications.

A custom Sales Targeting Agent has been deployed into Agentforce. When a Sales employee holds a conversation with the agent and asks it to analyze and prioritize prospects, the agent leverages the Einstein Platform to reach the trained model. The Einstein Platform makes outbound calls to models hosted in Amazon SageMaker, and those calls pass through the Einstein Trust Layer, which enforces security, governance, and data-protection controls on every inference request. The models return their targeting predictions along the same trusted path, and the agent then surfaces actionable marketing recommendations to the employee as a single, seamless conversation.

Underpinning these interactions is Data 360, which bridges to the AWS data sources and supplies the unified behavioral and transactional data that grounds the agentic reasoning. Customer click and web activity data is stored in Amazon Redshift, connected to Data 360 as a zero-copy integration so the data is queried in place without being moved or duplicated. Purchase history data is stored in Amazon S3 and brought into the platform through an ingest connection. Having this grounded, harmonized context ensures that the model and agent contribute to the conversation with accuracy.

In AWS, the intelligence behind the marketing analysis are Sales targeting models built in Amazon SageMaker. The models are trained on data that flows from Data 360 into SageMaker via a real-time zero-copy connection initiated by SageMaker. This gives SageMaker direct access to the unified dataset - the combination of Redshift clickstream data, ingested S3 purchase history, and Sales Cloud data all combined and unified by Data 360. The results are models trained on a complete, current view of each customer's web behavior, buying patterns, and CRM data.

The models are run in real-time to perform real-time predictions of each customer's propensity to buy and likelihood of churn. This gives the Sales Targeting Agent the most accurate predictions to use to support the decisions of the Sales employee.

## Downloadable Links

- [Lucid](https://lucid.app/lucidchart/editNew/5d59a412-c300-4ea0-a205-7af2a85f5ea6)
- [Image](https://architect.salesforce.com/ns-assets/reference-architectures/landscapes/agentforce-byom-with-aws-sagemaker.webp)
