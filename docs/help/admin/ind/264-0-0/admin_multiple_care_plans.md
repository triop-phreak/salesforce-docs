---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9b9b30b59c862005dc8142139cc10e20e6542b8053ca56b5c187e01237d1de7
title: Multiple Care Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_multiple_care_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_multiple_care_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cded23dbfa1731ce68aaa6bf5c92d216806dfcd4f9eed2a082560ac36c0d47e
description: When multiple care plans are enabled in your org, care coordinators can create one or more care plans per person, allowing more focused, manageable care components. All care plans for a given person appear in a condensed view within the console, allowing easy access to the underlying problems, goals, and tasks.
products:
  - Health
release: "264"
---
# Multiple Care Plans

When multiple care plans are enabled in your org, care coordinators can create one or more care plans per person, allowing more focused, manageable care components. All care plans for a given person appear in a condensed view within the console, allowing easy access to the underlying problems, goals, and tasks.

A primary care plan is created for every new patient or member and added to their account. The Care Plan field on Account is automatically populated at the time of initial conversion, but you can add a different care plan in the future. You can set up a different process for updating that field, and create workflows for managing multiple open and closed care plans.

The patient card menu provides easy access to manage any open care plan associated with the person. In the All Care Plans view, care coordinators can see and manage every detail of a care plan. It’s easy to expand a care plan and see its details or open a care plan and work on it in its own tab.

Initially, only the person's primary care plan appears in the All Care Plans view. (You can determine the primary care plan by viewing the value in the Care Plan field on their Account record.) As care plans are added for the person, they appear in the order in which they were created with the newest care plan appearing first. Create custom care plan record types to give care coordinators flexibility in tracking and managing their patients or members by using different types of care plans.