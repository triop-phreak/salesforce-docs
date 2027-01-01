---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca2d1b6b48ecd210c07ff5b13be20e489050183d2647e2c1b0cc76d23e5c354e
title: Set Up Patient and Member Outreach
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_health_engmt_patient_and_member_outreach.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_patient_and_member_outreach.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b697c1859d8d96911c082e150b6f5c75e7d5568e303af4efd6b2286002500bb8
description: Healthcare marketing teams use Patient and Member Outreach in the Health Engagement app to create and manage multichannel campaigns. Member engagement is made easier by working with pre-built tools such as outbound engagement templates, flows, and Data 360 components.
products:
  - Health
release: "264"
---
# Set Up Patient and Member Outreach

Healthcare marketing teams use Patient and Member Outreach in the Health Engagement app to create and manage multichannel campaigns. Member engagement is made easier by working with pre-built tools such as outbound engagement templates, flows, and Data 360 components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Agentforce for Health Cloud, and Data Cloud add-on licenses</td></tr></tbody></table>

For example, the care gap closure outbound engagement template automatically engages members with one or more open care gaps through personalized emails and SMS reminders. This template is powered by these pre-built components:

- Care Gap Closure Identity Resolution that creates a unified profile of the member based on the member 360 data.
- Care Gap Closure Segment that segments records from the Unified Individual HECG DMO with an open care gap status and a care gap target resolution date that’s within 14 days from the current date.
- Care Gap Data Graph that joins data from the Unified Individual HECG DMO and other related DMOs to get details to include in the outreach emails for care gap closure.
- Unify Health Risk Details batch data transform that joins Health Risk Evaluation, Health Risk Evaluation Detail, and Health Risk Evaluation Outcome to create Unified Health Risk Details.
- Health Engagement: Close Care Gaps flow that creates care gap closure outreach and follow-up tasks for unified individuals based on risk scores and outreach engagement.
- Email and SMS templates that are personalized for each member using the data graph merge fields.

Now, let's set up Patient and Member Outreach so that your marketing team can start using the engagement tools.

Here's a video of the setup to help you get started:

- **[Enable Person Accounts and Assign Permissions for Patient and Member Outreach](https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_enable_person_accounts_and_assign_perms.htm&release=264.0.0&type=5)**  
    To help your marketing teams create and manage outreach campaigns for patients and members, enable person accounts and assign the required permissions to the marketing admin and marketing manager.
- **[Enable Care Gaps for Patient and Member Outreach](https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_enable_care_gaps.htm&release=264.0.0&type=5)**  
    Enable Care Gaps and provide the required permission for marketing teams to access the tasks that a patient or member has to complete to close open care gaps.
- **[Configure Marketing Cloud for Patient and Member Outreach](https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_configure_marketing_cloud.htm&release=264.0.0&type=5)**  
    Deploy the required Marketing Cloud data kits and configure the engagement channels to streamline member and patient outreach.
- **[Set Up Data 360 for Patient and Member Outreach](https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_set_up_data_360.htm&release=264.0.0&type=5)**  
    Deploy the data kits required to set up Health Engagement patient and member outreach. Then, review the identity resolution, data graphs, and segments.
- **[Ingest Care Gap Data and Associated Records from External Systems](https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_ingest_external_care_gap_data.htm&release=264.0.0&type=5)**  
    Connect an external system, such as an electronic medical record (EMR), to Data 360 so care gap data and associated records flow in for unified patient and member outreach. Create an Ingestion API connector, then deploy the External Care Gap Integration Data Kit to map the incoming records to Health Cloud data model objects.