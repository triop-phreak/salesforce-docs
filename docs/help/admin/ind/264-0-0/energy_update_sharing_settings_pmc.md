---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1624da97df68c31d2de1085674924257a2188c60c20830a5987d4da3dc7bdf37
title: Consider Updating Sharing Settings for Program Management Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_update_sharing_settings_pmc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_update_sharing_settings_pmc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33cc6395a9e3fa9f9945a38a8be7e43f44d202e5556a0f986f5d7426a8810fe7
description: Consider updating your sharing settings to grant access to the objects used by Program Management Console.
products:
  - Energy and Utilities
release: "264"
---
# Consider Updating Sharing Settings for Program Management Console

Consider updating your sharing settings to grant access to the objects used by Program Management Console.

Some organizations choose to control object access globally using org-wide default settings. Refer to this table for suggested access settings for Program Management Console objects.

These are suggestions only—your organization may have different security model requirements. Check with your system administrator or implementation partner for help and advice about sharing settings.

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. Set these org-wide defaults.
    
    OWD settings for Program Management Console   
    | Object | Default Internal Access | Default External Access |
    | --- | --- | --- |
    | Account and Contract | Public Read Only | Public Read Only |
    | Contact | Public Read Only | Private |
    | Asset | Controlled by Parent | Controlled by Parent |
    | Premises | Public Read Only | Public Read Only |
    | Attribute Assignment | Public Read/Write | Public Read/Write |
    | Vlocity Attribute Category | Public Read/Write | Public Read/Write |
    | Omni Process | Public Read Only | Public Read Only |
    | Program | Public Read Only | Public Read Only |
    | Program Product | Public Read Only | Public Read Only |
    | Benefit Type | Public Read Only | Public Read Only |
    | Omni UI Card | Public Read Only | Public Read Only |
    | Product | Public Read Only | Public Read Only |
    | Application Form Template | Public Read Only | Public Read Only |
    | Omni Data Transformation | Public Read Only | Public Read Only |
    | Action Plan | Public Read Only | Private |
    | Action Plan Template | Public Read Only | Private |
    | Individual Application | Public Read Write | Private |
    | Program Enrollment | Public Read Only | Private |
    | Unit of Measure | Public Read Only | Private |
    | Benefit Assignment | Public Read Only | Private |
    | Expression Set | Public Read Only | Private |
    | Outcome | Public Read Only | Private |
    | Indicator Definition | Public Read Only | Private |
    | Time period | Public Read Only | Private |
    | Usage Impact Factor | Public Read Only | Private |
    | Usage Impact Group | Public Read Only | Private |
    | Usage Impact Group Version | Public Read Only | Private |
    | Attribute Definition | Public Read Only | Public Read Only |
    | Attribute Picklist | Public Read Only | Public Read Only |
    | Attribute Category | Public Read Only | Public Read Only |
    | Attribute Category Attribute | Public Read Only | Public Read Only |
    | Product Classification | Public Read Only | Public Read Only |
    | Product Classification Attribute | Public Read Only | Public Read Only |