---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94cd93380363d992bbc324d281697b336b958d7f9ae233333c42a43134a69757
title: Considerations for Using Transaction Dispute Management Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tdm_considerations_solution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_considerations_solution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 305b0f5249a001252da3e6e57970ca0b7ca55110f1e1d35d3644d3c866f1e9fd
description: Before you install Transaction Dispute Management Solution, review these considerations.
products:
  - Financial Services
release: "264"
---
# Considerations for Using Transaction Dispute Management Solution

Before you install Transaction Dispute Management Solution, review these considerations.

- Install the solution in a new org. Installing it in an existing org may cause deployment errors.
- Salesforce recommends starting in a sandbox to verify that the installed configuration meets your needs before rolling it to production. To deploy to a production org, your Apex code must have at least 75% code coverage.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The initial setups that install data and metadata are unavailable in active production orgs and Government Cloud orgs.
- If the installation fails, view the logs to resolve issues. If the problem persists, contact Salesforce Customer Support.
- The solution deploys sample data. Install the solution in a sandbox, Developer Edition org, or FSC Trial org to explore features.
- Visa Resolve Online features are Non-SFDC Applications subject to additional terms in the [Salesforce Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/).
- Sample configurations and data deployed by Transaction Dispute Management Solution aren't automatically removed. To prevent data conflicts, manually delete the sample data before adding production data.