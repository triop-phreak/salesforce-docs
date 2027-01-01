---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fad15d59591322b0c9f6112e5506cffa95eef9bd053928cddac4b086a77f3f2a
title: Build Excel-Based Automations (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_agentforce_supply_chain_excel_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_agentforce_supply_chain_excel_agent.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4b04b4c1db31c36c061e4fd4f3d1d42deab980ed85123cadfafb1d4e3e91345
description: Build an automation from an existing or generated spreadsheet with the Excel Agent (beta). Provide the shared fields as values to add, the requested fields as values to get back, and explain how to use that data. Then the agent automatically inputs the shared field values, runs all formulas, and extracts the requested field values. It’s also easy to see what the agent does when the task runs. Instead of digging through complex agent audit histories, users can download the Excel file to review all formulas and processed data in one place.
products:
  - Cross Cloud
release: "262"
---
# Build Excel-Based Automations (Beta)

Build an automation from an existing or generated spreadsheet with the Excel Agent (beta). Provide the shared fields as values to add, the requested fields as values to get back, and explain how to use that data. Then the agent automatically inputs the shared field values, runs all formulas, and extracts the requested field values. It’s also easy to see what the agent does when the task runs. Instead of digging through complex agent audit histories, users can download the Excel file to review all formulas and processed data in one place.

**Where:** This feature applies to an Agentforce Operations workspace that's external to Salesforce for an additional cost. To purchase an Agentforce Operations license, contact your Salesforce account executive.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note This feature is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**How:** Assign a task to the Excel Agent (1) and then add fields in the Share information (2) and Request information (3) sections. To use an existing Excel file, for Documents (4), upload the file. Then, for Description (5), tell the agent where to add the shared fields to the spreadsheet and how to extract the requested values. If you don't have an existing Excel file, for Description (5), describe the calculations or logic you want to perform on the shared fields to generate values for the requested fields.

![A task that's configured to have an agent generate an Excel file](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/262_generate_excel_file.png)