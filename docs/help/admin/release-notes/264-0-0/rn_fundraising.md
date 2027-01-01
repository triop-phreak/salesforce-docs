---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c622930e5135ec23965fe1317bb20489f02aaf8c88da6e38ff34b9828dd4a9b
title: Fundraising
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fundraising.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 236814035ef4b648a5883f2239c46062f0d54ffe03b0a8ecb7d09c16f292fbaf
description: Eliminate manual household name maintenance with formula-based naming that recalculates automatically as household composition changes.
products:
  - Cross Cloud
release: "264"
---
# Fundraising

Eliminate manual household name maintenance with formula-based naming that recalculates automatically as household composition changes.

- **[Automate Household Creation for Person Accounts](https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_automate_household_creation.htm&release=264.0.0&type=5)**  
    Define your own conditions for automating household creation without building custom code. The Create Households for Person Accounts invocable action gives you control over when to create household accounts, party relationship groups, and account contact relations. A mapped lookup field relates each person account to its primary household and stays in sync as membership changes.
- **[Create Households for Person Accounts During Gift Entry](https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_automate_household_gift_entry.htm&release=264.0.0&type=5)**  
    Add donors to households directly from the Gift Entry Grid or the Business Process API without building separate automation. Gift officers can reduce manual steps and keep donor data organized by creating households during gift entry. Partners can programmatically create households in bulk by using gift or commitment payloads. Donor records stay complete from the point of entry, immediately closing reporting gaps.
- **[Automatically Generate and Maintain Household Names](https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_auto_household_naming.htm&release=264.0.0&type=5)**  
    Keep household account names accurate and professional as family dynamics change. Define formula-based naming patterns to automatically recalculate household names whenever you add, remove, or update members. The naming engine listens for changes to household membership and member details and then recalculates names in real time.
- **[Automatically Credit Gifts to Household Members](https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_auto_household_soft_credits.htm&release=264.0.0&type=5)**  
    Recognize every family member's philanthropic influence by generating Gift Soft Credit records for eligible household members after one member makes a gift. Automatic household soft crediting eliminates the manual, error-prone process of researching and crediting household members for each gift. Instead of spending several minutes per gift on manual searches and record creation, automatically create soft credits the moment a gift transaction saves. Automatic crediting delivers consistent soft credits, complete donor recognition, and accurate household giving reports without manual effort.
- **[More Accurate Gift Designation Calculations](https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_designation_accuracy.htm&release=264.0.0&type=5)**  
    Distribute gift amounts across designations more accurately, even for large or complex gifts. Rounding errors that caused incorrect designation of dollar amounts no longer occur. Updated entry pages also clarify which value drives each designation.
- **[Scale Fundraising Rollups with Data Cloud DPE Definitions](https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_dpe_data_cloud_definitions.htm&release=264.0.0&type=5)**  
    Admins at large fundraising organizations can now run DonorGiftSummary, OutreachSummary, and Gift Designation rollups on Data Cloud instead of CRM Analytics. This avoids the processing limits that block or fail jobs at high data volumes. Use the new Manage Fundraising DPE Data Cloud Definitions invocable action to clone, activate, and run multiple Data Cloud definitions in a single action.
- **[Turn On and Configure Fundraising with Agents](https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_agentic_setup.htm&release=264.0.0&type=5)**  
    Admins and implementation partners can ask an AI agent to turn on Fundraising, assign permission sets, create a default gift designation, and turn on related features. The agent also offers to set up these optional enhanced features: interest tags, interaction summaries, record alerts, life events, and timeline. Work from the command line or another agent channel. Previously, these tasks required working through multiple pages in Setup.
- **[New and Changed Objects for Fundraising](https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_new_changed_objects.htm&release=264.0.0&type=5)**  
    Do more with the new and updated Fundraising objects.
- **[Changed Metadata Types for Fundraising](https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_changed_metadata_types.htm&release=264.0.0&type=5)**  
    Do more with the updated Fundraising metadata types.
- **[New Invocable Actions for Fundraising](https://help.salesforce.com/s/articleView?id=release-notes.rn_nonprofit_new_invocable_actions.htm&release=264.0.0&type=5)**  
    Do more with the new invocable actions for Fundraising.
- **[New Apex Namespace for Fundraising](https://help.salesforce.com/s/articleView?id=release-notes.rn_nonprofit_apex.htm&release=264.0.0&type=5)**  
    Learn more about the new Apex namespace available for Fundraising.