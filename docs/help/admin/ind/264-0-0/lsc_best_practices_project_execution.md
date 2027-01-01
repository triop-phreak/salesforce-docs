---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab973eb0c243db3125fcce4c78328809d3a6828b0407bf24179d05a12d827e7e
title: Project Execution Best Practices for Life Sciences Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_best_practices_project_execution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_best_practices_project_execution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8874b082303d047a3647cf8737b6008f8a66bb42440d1e3add799f639e4102ae
description: Review project implementation best practices gathered by Salesforce from partners, clients, and professional services. Adopt these insights for your own implementation.
products:
  - Life Sciences
release: "264"
---
# Project Execution Best Practices for Life Sciences Cloud

Review project implementation best practices gathered by Salesforce from partners, clients, and professional services. Adopt these insights for your own implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Planning

- Agree project roles and responsibilities at the beginning. Determine the following:
    - How to conduct the implementation.
    - Identify procedures for escalating project risks/problems.
    - Decide on communication methods and frequency.
- Establish the function of the Architect: Governs changes to the data model and coordinates various logic pieces such as triggers, scheduled jobs, and technical design.
- Discuss documentation processes and requirements upfront.
    - Request compliance documentation at the launch of a project to ensure you meet local industry regulations and standards. Some companies require heavy amounts of documentation to meet compliance regulations.
    - Decide on your object naming and documentation standards before you start to implement any features.
- Consider the Life Sciences Cloud release schedule and holidays when you plan the timeline for an implementation project.
- Avoid development customizations as much as possible.This adds risks, extends timelines, and adds maintenance costs to the project.
    - Design changes can impact requirements, and requirement changes can impact the time required for technical resources.

## Testing

- To avoid surprises when you go live, consider validating all tests upon every push of code to a dev branch.
- Plan ahead to conduct integration tests well before the client UAT. Performing integration testing too close to UAT doesn't allow sufficient time to resolve any challenges that you encounter. Integration tests involve the Life Sciences Cloud mobile app and the Life Sciences Cloud org on the web. Increase the API limits during Regression and UAT to avoid governor limit issues during testing.
- Conduct performance tests from within the customer network on a user's device from the start. This provides the best real experience for the customer to test from.
- Consider device consistency during the unit, regression, and UAT testing phases of an implementation. For example, the team cannot test with a Mac and Chrome during regression testing, and then test with Windows and Chrome for UAT. Similarly, the team cannot do regression testing with one version of iPad and then UAT with a different version of iPad. The behavior and test criteria differs in these scenarios. Therefore, the best practice is to keep device testing consistent.

## Support

- Bandwidth, outdated browser versions, and network latency can degrade user experience.
- Raise a case with the Salesforce support team as needed.