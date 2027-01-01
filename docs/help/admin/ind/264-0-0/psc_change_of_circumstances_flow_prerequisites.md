---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ceca5ea73c72d2829ee0bed33f89ee59791c280c05c57d492bac08e7ae84c35
title: Change of Circumstances Flow Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_change_of_circumstances_flow_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_change_of_circumstances_flow_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77b843a9ca066361b6aea89e4c056df522b56df374749efb57aa4dd803f75a36
description: Before you set up the change of circumstances application guided flow in Public Sector, complete the prerequisites.
products:
  - Public Sector
release: "264"
---
# Change of Circumstances Flow Prerequisites

Before you set up the change of circumstances application guided flow in Public Sector, complete the prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

1. Complete the [Benefit Management Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_management_prerequisites.htm&release=264.0.0&type=5 "Before you set up benefit management in Public Sector, complete the prerequisites.").
2. [Deploy the Benefit Management Discovery Framework Template](https://help.salesforce.com/s/articleView?id=ind.psc_deploy_benefit_mangement_discovery_framework_template.htm&release=264.0.0&type=5 "Deploy version 5 or later of the Discovery Framework sample template for benefit management in Public Sector.").
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)
    
    Important Make sure that you deploy version v5 of the sample template.
3. [Create a Trigger to Screen Benefit Applications](https://help.salesforce.com/s/articleView?id=ind.psc_create_trigger_to_screen_benefit_application.htm&release=264.0.0&type=5 "Create a trigger to call an Integration Procedure when an individual application record is created for a benefit applicant assessment application. The Integration Procedure performs basic screening on the application, such as checking whether the participants named in the application are U.S. citizens. If the application fails the screening, then the Integration Procedure denies the application. If the application passes, then the Integration Procedure queues it for caseworkers to review.").
4. [Activate the Benefit Application Integration Procedures](https://help.salesforce.com/s/articleView?id=ind.psc_activate_benefit_application_integration_procedures.htm&release=264.0.0&type=5 "Activate the Discovery Framework Integration Procedures to save application data, modify returned applications, and process benefit applications.").