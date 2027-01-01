---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6df04c7e74443dbeabf40bb0ef73c9eafedf99ed42e8cabf8ba713857df303f
title: Emergency Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_emergency_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_emergency_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f7007f0c72d4cbd9aac8b6df5d5771c9e870deac59ffba1a94a0c3b675602e0
description: Coordinate emergency response operations by managing incidents, dispatching service resources, and tracking service restoration within Energy & Utilities. During outages and emergencies, utility companies must rapidly identify affected areas, mobilize qualified service resources, and restore service while complying with labor union agreements. With Emergency Management in Energy & Utilities, dispatchers and incident commanders can manage the full emergency response lifecycle, from incident creation through crew dispatch and restoration tracking.
products:
  - Energy and Utilities
release: "264"
---
# Emergency Management

Coordinate emergency response operations by managing incidents, dispatching service resources, and tracking service restoration within Energy & Utilities. During outages and emergencies, utility companies must rapidly identify affected areas, mobilize qualified service resources, and restore service while complying with labor union agreements. With Emergency Management in Energy & Utilities, dispatchers and incident commanders can manage the full emergency response lifecycle, from incident creation through crew dispatch and restoration tracking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Energy &amp; Utilities - Growth, Field Service for Energy &amp; Utilities and Contractors for Energy &amp; Utilities</td></tr></tbody></table>

Use Emergency Management to:

- Create and track incidents linked to service outages, affected assets, and service territories.
- View workforce availability by pay grade and service territory before initiating callouts.
- Generate ranked callout rosters that comply with labor union seniority and prioritization rules.
- Send push notifications to field technicians on the Salesforce Field Service mobile app and track their responses.
- Produce auditable records of every callout decision for regulatory compliance and grievance resolution.

- **[Emergency Response Roles](https://help.salesforce.com/s/articleView?id=ind.energy_emergency_response_roles.htm&release=264.0.0&type=5)**  
    Emergency Management supports four personas in the emergency response workflow.
- **[Emergency Management Components and Integrations](https://help.salesforce.com/s/articleView?id=ind.energy_emergency_management_components_and_integrations.htm&release=264.0.0&type=5)**  
    Emergency Management works with these Energy & Utilities Cloud and Field Service components.
- **[Emergency Callout Compliance and Auditing](https://help.salesforce.com/s/articleView?id=ind.energy_emergency_callout_compliance_and_auditing.htm&release=264.0.0&type=5)**  
    Maintain auditable records of callout decisions to demonstrate compliance with labor union agreements and avoid grievances.
- **[Emergency Callout Process](https://help.salesforce.com/s/articleView?id=ind.energy_emergency_callout_process.htm&release=264.0.0&type=5)**  
    Initiate callouts, generate ranked rosters by pay grade, and mobilize service resources during emergency restoration events. The emergency callout process helps dispatchers rapidly mobilize qualified field technicians for restoration work. When an outage or emergency occurs, the dispatcher creates a resource callout record linked to a service appointment on the work order. The system then identifies eligible service resources through the Field Service managed package, groups them by pay grade within each service territory, and generates a ranked roster for notification and response tracking.
- **[Set Up Emergency Management for Energy & Utilities](https://help.salesforce.com/s/articleView?id=ind.energy_set_up_emergency_management_for_energy_utilities.htm&release=264.0.0&type=5)**  
    Mobilize restoration crews during emergencies, outages, and incidents by setting up Emergency Management. With Emergency Management configured, dispatchers can run a customizable callout process that checks workforce availability by pay grade, generates a ranked roster of eligible service resources, and notifies those resources directly on their mobile devices.
- **[Set Up Emergency Callout Notifications](https://help.salesforce.com/s/articleView?id=ind.energy_set_up_emergency_callout_notifications.htm&release=264.0.0&type=5)**  
    Mobilize your service resources by sending emergency callouts as push notifications to the Salesforce Field Service mobile app. Service resources can quickly accept or decline assignments directly from their device.
- **[Customize Your Flows in Emergency Management Flows](https://help.salesforce.com/s/articleView?id=ind.energy_customize_your_flows_in_emergency_management_flows.htm&release=264.0.0&type=5)**  
    Tailor your emergency callout automation to your utility by cloning and customizing the provided template flows. Adjust configurable constants, formulas, and eligibility rules to notify service resources for using your own logic and labels.
- **[Create an Emergency Callout Roster](https://help.salesforce.com/s/articleView?id=ind.energy_create_an_emergency_callout_roster.htm&release=264.0.0&type=5)**  
    Dispatch resources quickly during an incident by generating an emergency callout roster and adding ranked resources to the assignment list.
- **[Troubleshoot Workforce Availability in Emergency Management](https://help.salesforce.com/s/articleView?id=ind.energy_troubleshoot_workforce_availability_in_emergency_management.htm&release=264.0.0&type=5)**  
    When the available resource count on a callout requirement is zero or blank, use these checks to find why Field Service returns no eligible resources.