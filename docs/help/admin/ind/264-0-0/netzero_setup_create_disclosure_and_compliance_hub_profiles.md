---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a49534139c0bbc5951fb115441b79235c6e1b1fb7f37874d09615d3780b6836
title: Create a Disclosure and Compliance Hub Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_create_disclosure_and_compliance_hub_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_create_disclosure_and_compliance_hub_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6074de4fa0030cd805381ba04fd8f780de23cfb1ea1e5b881ad9eed9dca3a700
description: Define how users access objects and data, and which actions they can perform.
products:
  - Net Zero
release: "264"
---
# Create a Disclosure and Compliance Hub Profile

Define how users access objects and data, and which actions they can perform.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click **New Profile**.
3. For the existing profile, select **Standard User**.
4. For the profile name, enter Disclosure and Compliance Hub User.
5. Save your changes.
6. Enable Create, Read, Edit, and View All Records access to these objects:
    
    - Assessments
    - Assessment Questions
    - Assessment Question Assignments
    - Assessment Question Configs
    - Assessment Question Responses
    - Assessment Question Sets
    - Assessment Question Set Configs
    - Assessment Question Versions
    - Omni DataPacks
    - Omni Data Transformations
    - Omni Data Transformation Configs
    - Omni Data Transformation Items
    - Omni Electronic Signature Templates
    - Omni Integration Procedure Configurations
    - Omni Interaction Access Configurations
    - Omni Interaction Configurations
    - Omni Processes
    - Omni Process Assessment Question Versions
    - Omni Process Compilations
    - Omni Process Elements
    - Omni Process Transient Data
    - Omniscript Configurations
    - Omniscript Saved Sessions
    - Omni UI Cards
    - Omni Ui Card Configs
    - Tag Categories
    - Tag Category Assignments
    - Interest Tags
7. If you’re using Information Library, enable Create, Read, Edit, and View All Records access to these objects. If you also want users to modify each other’s records, enable the Modify All Records access:
    
    - Content Links
    - Content Sources
    - Document Clauses
    - Document Clause Sets
    - Information Library External Documents
    - Materiality Topics
    - Materiality Topic Document Clause Sets
    - Materiality Topic References
8. Save your changes.