---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 896c8b972a294274df9125374d54cf0b976bcb95bf27b1e35daf9f0a1e88cccf
title: DevOps Testing Glossary of Terms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_glossary_of_terms.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_glossary_of_terms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fc78ff28897cd0c8a5901d4035c516887935e54d6bb31c3584c1f94c79bf43d
description: Get familiar with the key terms and concepts related to DevOps Testing.
products:
  - Salesforce Platform
release: "264"
---
# DevOps Testing Glossary of Terms

Get familiar with the key terms and concepts related to DevOps Testing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Code Coverage

The percentage of executable lines of code covered by a test suite. DevOps Testing calculates this value by dividing the total number of lines run by the number of lines in the classes covered by the tests, then multiplying the result by 100. For the default test suite, DevOps Testing fetches the org-wide coverage. Use this value to assess the quality of your test suite. See [Testing and Code Coverage](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_code_coverage_intro.htm).

Quality Gate

The checkpoints that ensure only work items that meet quality criteria move to the next pipeline stage.

Severity

A value ranging from 1 to 5 that helps prioritize failing tests according to their potential impact. DevOps Testing supports these severity levels.

- 1 - Critical
- 2 - High
- 3 - Medium
- 4 - Low
- 5 - Info

Test

A set of conditions under which you determine whether a system or change is working as intended.

Test Execution

The process of running a test that is part of a test suite.

Test Provider

A testing solution to automate and manage testing activities. For example, Copado Robotic Testing, Provar Automation, Salesforce Code Analyzer v5, and so on.

Test Suite

A collection of tests for the same test provider.

Test Suite Execution

The process of running a group of tests assigned to a pipeline stage to verify functionality and identify potential issues. A test suite can be run independently or as part of a test suite group.

Test Suite Execution Group

A collection of test suites run for a particular pipeline stage in the DevOps process.