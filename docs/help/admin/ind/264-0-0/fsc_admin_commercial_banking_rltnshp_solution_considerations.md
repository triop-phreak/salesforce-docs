---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c85481cc419d30a9c2b0f7ec2c285c9f4cfa78db6b302469ac33ed167eff8df4
title: Considerations for Using Commercial Banking Relationship Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_commercial_banking_rltnshp_solution_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_commercial_banking_rltnshp_solution_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e08a1e30cb262e65235d7022ca5e591f6711631570a26acf719a8cdb9545572b
description: Before you install Commercial Banking Relationship Solution, review these considerations.
products:
  - Financial Services
release: "264"
---
# Considerations for Using Commercial Banking Relationship Solution

Before you install Commercial Banking Relationship Solution, review these considerations.

## Considerations and Limitations

- Install the solution in a new org. Installing it in an existing org may cause deployment errors.
- Salesforce recommends starting in a sandbox to verify that the installed configuration meets your needs before rolling it to production. To deploy to a production org, your Apex code must have at least 75% code coverage.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The initial setups that install data and metadata are unavailable in active production orgs and Government Cloud orgs.
- If the installation fails, view the logs to resolve issues. If the problem persists, contact Salesforce Customer Support.
- The solution deploys sample data. Install the solution in a sandbox, Developer Edition org, or FSC Trial org to explore features.
- Sample configurations and data deployed by Commercial Banking Relationship Solution aren't automatically removed. To prevent data conflicts, manually delete the sample data before adding production data.