---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f56d9af834fb21e8e4ae76b5767e0b47c46abc1264d279b27bec870d03fd7cf1
title: Start Up to 2,500 Workflows from a CSV File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_agentforce_supply_chain_start_multiple_workflows.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_agentforce_supply_chain_start_multiple_workflows.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54b27480f7fbc666401d6904b3091ce3a1c8930e48d0d1b2decd1eeea087f022
description: Use a full-page wizard to upload CSV data and start up to 2,500 workflows at a time. The wizard supports blueprints with document fields and includes validation that reduces failures from invalid or missing data. The previous workflow creation limit was 500, and the product didn’t support blueprints with document fields.
products:
  - Cross Cloud
release: "262"
---
# Start Up to 2,500 Workflows from a CSV File

Use a full-page wizard to upload CSV data and start up to 2,500 workflows at a time. The wizard supports blueprints with document fields and includes validation that reduces failures from invalid or missing data. The previous workflow creation limit was 500, and the product didn’t support blueprints with document fields.

**Where:** This feature applies to an Agentforce Operations workspace that's external to Salesforce for an additional cost. To purchase an Agentforce Operations license, contact your Salesforce account executive.

**How:** From the Blueprints page, open the blueprint’s menu by clicking the three dots. Select **Bulk create via CSV** to run the full-page wizard. Upload your CSV. The Review step validates data to reduce failures. The workflows run automatically after creation.

![Create multiple workflows wizard showing data validation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/262_bulk_create_workflows.png)