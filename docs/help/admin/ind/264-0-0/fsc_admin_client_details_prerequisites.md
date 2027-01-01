---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1276a2f8152cebd5ffbff1ec9bb60786755c6d41389231c7da25f065b6e6a88f
title: Prerequisites for Setting Up Client Detail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_client_details_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_client_details_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27eef349ffcfd55bffa3313352e3e4bda234f749d391cddc1f0b10c3a3291445
description: Complete all prerequisites before setting up Client Detail and its components.
products:
  - Financial Services
release: "264"
---
# Prerequisites for Setting Up Client Detail

Complete all prerequisites before setting up Client Detail and its components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

- Complete the prerequisites check in Agentic Advisor setup. The check verifies required permissions, org preferences, and integrations. See [Set Up Agentic Advisor for Wealth](https://help.salesforce.com/s/articleView?id=ind.fsc_agentic_advisor_setup.htm&release=264.0.0&type=5 "Agentic Advisor app for wealth advisors in Financial Services Cloud brings client data, daily priorities, and meeting workflows into a single workspace. From the home page, advisors start each day with a unified dashboard of urgent tasks, client insights, and portfolio alerts. Set up the app through a guided setup experience that activates pages, assigns permissions, and verifies prerequisites.").
- Install the data kit for your data model. If your Salesforce preference is set to the standard objects data model, install the FSC Agentic Advisor Data Kit. If your Salesforce preference is set to the Financial Services Cloud Managed Package data model, install the FSC Agentic Advisor Managed Package. See [Set Up Agentic Advisor for Wealth](https://help.salesforce.com/s/articleView?id=ind.fsc_agentic_advisor_setup.htm&release=264.0.0&type=5 "Agentic Advisor app for wealth advisors in Financial Services Cloud brings client data, daily priorities, and meeting workflows into a single workspace. From the home page, advisors start each day with a unified dashboard of urgent tasks, client insights, and portfolio alerts. Set up the app through a guided setup experience that activates pages, assigns permissions, and verifies prerequisites.").
- Verify which data model your org uses. Component configuration and available fields differ between the standard objects data model and the Financial Services Cloud Managed Package data model. Your data model preference shows in the Agentic Advisor setup.
- Configure field-level security for the fields that you want to show to advisors on the Household Snapshot and Client Pulse components. See [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&language=en_US).
- Verify household accounts use the appropriate record type for your data model.
- To populate primary member details on Household Snapshot, make sure you have [enabled contacts to multiple accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_set_up.htm&type=5&language=en_US) in your Salesforce org and each household record has a primary member.
- The Insights and Actions component uses the Run My Day Definition to determine which insights appear to advisors. Set up Run My Day and create at least one Run My Day Definition. See [Set Up Run My Day](https://help.salesforce.com/s/articleView?id=ind.fsc_runmyday_setup.htm&release=264.0.0&type=5 "Assign permissions, install the required data kit, create a Run My Day definition, and add the Run My Day components to a Lightning home page.").