---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b607377f282bf1b8545e8e844d5741aeeb49a37930585fbb99336ff07cac9ee
title: Data Auditing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_audit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_audit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23cffc822154966df80b700ad0d86738eb671ec37aae25cad467c29812851d7e
description: Complete the final internal and external auditing processes to validate and then verify the validity of your carbon calculations.
products:
  - Net Zero
release: "264"
---
# Data Auditing

Complete the final internal and external auditing processes to validate and then verify the validity of your carbon calculations.

## Internal Audits

Ask admins to give internal auditors access to the app by assigning them the Net Zero Cloud Auditor profile. Internal audits validate primary data and emissions factors to ensure that they are calculated accurately. Internal auditors can use Chatter to post questions and communicate investigation results. You can change a record’s stage to Internal Audit to indicate that the record completed the auditing process.

## External Audits

Ask admins to add external users to the app by assigning them the Net Zero Cloud Auditor profile, which provides read-only access to the carbon footprint data. External audits are the final validation and verification steps in the carbon accounting process. You can change a record’s stage to External Audit to indicate that the record completed the auditing process.

- **[Export Carbon Calculations](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_export_carbon_calculations.htm&release=264.0.0&type=5)**  
    Export the greenhouse gas emissions calculations used in the annual emissions inventory and carbon footprints to audit Net Zero Cloud calculations. Auditors can view the original values used in the calculations and verify the calculations in the energy use records related to Stationary Asset Carbon Footprints, Vehicle Asset Carbon Footprints, Scope 3 Carbon Footprint, and Annual Emissions Inventory.