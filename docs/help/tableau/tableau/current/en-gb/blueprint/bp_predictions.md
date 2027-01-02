---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5898e3d98699e2726e152e8e115dcb61d40d8d9f4d23952e9973f2a64e067638
title: CRM Analytics predictions survey
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_predictions.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45e70a919df3c5bafed500e6882a475261f41de2c299a47d3a0c6c17299f579a
description: Blueprint survey to help line-of-business sponsors prioritize Einstein Discovery prediction use cases.
---
[Skip to main content](#main-content)

# CRM Analytics predictions survey

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

Before creating stories/models and deploying predictions using Einstein Discovery, each line-of-business sponsor should survey their departments and teams to help them prioritise use cases and prediction needs. Each business team who will be using Einstein Discovery should complete the predictions survey or work with team members to document the information. The purpose of the survey is to identify the business use cases that require optimisation (descriptive and prescriptive predictions) and the sources of data that are needed. Additionally, this survey will help you determine if data scientist need to be involved, plan and execute prediction deployments, and assign model monitoring responsibilities.

Team

- What is the team's business function?
- Who are the targeted users?
- Do you need to collaborate with an existing data scientist team?
- Does your team have access to the data that needs to be analysed?
- Who on the team will need full licence access to CRM Analytics (to bring the data in, create stories/models and deploy predictions)?

Selection and management

- What business use cases will be used for predictions? Have the use cases been qualified as good or bad fit?
- What and where are the key sources of data for stories/models?
- How does your team source data (Salesforce, databases or warehouses, file exports, third-party, etc.?
- Do you have or require approval for models from a data scientist team?
- Have you incorporated data modelling methods such as CRISP-DM to qualify the business use cases?
- How does the data look for phase 1 (quick and dirty approach) and can you use CSV files to populate the dataset?
- How does the data look for production deployment and are you able to leverage data prep and build the orchestration needed?

Skills

- How is data secured?
- What business scientist skills and capabilities exist within the team?
- Who will be identified and trained as the Einstein Discovery champion (e.g. business scientist) within the team?
- Do you have the necessary business skills and insights to prioritise use cases?
- Do you have the necessary data engineering skills for any derived fields and feature engineering needs?

Security

- Have you already vetted and approved Salesforce cloud products and data centres with regards to using CRM Analytics?

Monitoring

- How are you going to monitor the accuracy of predictions (e.g. Model Manager, custom dashboard)?
- What is the accepted model accuracy threshold and who is going to be notified and alerted if the value is out of bounds?
- How often will you need to refresh model data?
- Who will be responsible for measuring business impact, performance and adoption rates of the model once it is deployed?
- How will the business monitor and measure the impact on processes and results from deployed predictions?