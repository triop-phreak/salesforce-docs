---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 672929111880c87fe17f67e42a577569ef95ecd7d5de87d8981ebbb0ae98e98b
title: Enable Benefit Management with Authorized Representative
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_authorized_representative_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_authorized_representative_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f903c5e985b199c21d03551c3fa26b26ec183ac2afe432a1ddfa6ecdb52afab
description: If you use Authorized Representative with Benefit Management, complete these steps first.
products:
  - Public Sector
release: "264"
---
# Enable Benefit Management with Authorized Representative

If you use Authorized Representative with Benefit Management, complete these steps first.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Assign the permission set licenses before you assign the permission sets. For the permission set licenses required for Public Sector features, see [View and Assign Permission Set Licenses in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_assign_permset_licenses.htm&release=264.0.0&type=5 "Understand permission set licenses in Public Sector and how to assign them to users.").

Assigning the permission set also assigns the associated permission set license and grants the access that each user needs.

1. Turn on program and benefit management.
    
    Benefit Management isn't a data-model requirement for Authorized Representative. If you use the Benefit Management Omni artifacts, turn on program and benefit management first. For the steps, see [Benefit Management Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_management_prerequisites.htm&release=264.0.0&type=5 "Before you set up benefit management in Public Sector, complete the prerequisites.").
2. Create a site from the Benefit Assistance Portal template.
    
    Authorized Representative runs on this site type. Complete the steps in [Benefit Assistance Site Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_assistance_comm_settings.htm&release=264.0.0&type=5 "Before you create a benefit assistance site from the Experience Cloud site template, complete the prerequisites."), and then create, publish, and activate the site.
3. Add the Authorized Representative permission set licenses to your org.
4. Assign the permission set that matches each user type.
    - For internal admins and agents, assign the Authorized Representative Access for Public Sector permission set.
    - For community users on Experience Cloud sites, assign the Authorized Representative Community Access for Public Sector permission set.
5. Give users at least Read access to the fields that the feature uses.
    
    The permission sets grant object-level create, read, update, and delete permissions, so you don't grant those permissions separately. See [Modify Field Access Settings](https://help.salesforce.com/s/articleView?id=sf.modifying_field_access_settings.htm&type=5&language=en_US) and [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=sf.users_fields_fls.htm&type=5&language=en_US).
    
    - Info Authorization Request: Pertains To, Consenter, Data Use Purpose, Expiration Date Time, Response Status, and Created Date
    - Authorization Tier Data Use Purpose: Data Subject, Data Use Purpose, and Authorization Tier Definition
    - Benefit Authorization Tier Definition: Benefit and Authorization Tier Definition
    - Authorization Tier Definition: Tier Type, Effective Start Date, Effective End Date, Default Revocation Interval, and Description
    - Authorization Form Consent: Consent Giver and Status
    - Benefit Assignment, Application Form, Application Form Relation, and Applicant: the fields that your intake flow uses, including the personal information fields on Applicant