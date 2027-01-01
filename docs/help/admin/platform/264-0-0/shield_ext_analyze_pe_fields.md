---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 937b09c3e5680e5053c5ca6e3c2504ddd0eb71571adc1baf34feeeaccd3e4210
title: Analyze Platform Encryption Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/shield_ext_analyze_pe_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.shield_ext_analyze_pe_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70ad595758f4be0909641f1b759c80b0f5d54527b1aaa25ec4249e70b11454e7
description: Determine which fields can be encrypted without affecting other configurations in an org. Prioritize which fields need encryption based on their sensitivity and compliance requirements.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Analyze Platform Encryption Fields

Determine which fields can be encrypted without affecting other configurations in an org. Prioritize which fields need encryption based on their sensitivity and compliance requirements.

1. Select the fields to be analyzed.
2. Click the **Analyze**.
    
    While the analysis is being performed, the application displays the status as “In Progress” and the Analyze button changes to "View Progress". When the analysis job completes, the tab automatically refreshes with the results. The user who initiated the analysis receives an email letting them know that the job is complete. The fields can now be reviewed in the Field Explorer.
3. Hover over each field's result to view information on why it was assigned its current status.