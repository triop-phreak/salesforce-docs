---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67330d760a5ce62f3f909e1670e1e6c70a939f3bcdf6680a05803f2c5497fbb9
title: Apply for Multiple Benefits in a Single Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_aps_benefit_mgmt_apply_multiple_benefits.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aps_benefit_mgmt_apply_multiple_benefits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 435e5f0dab57b01fdc6c1c192b4196229fa54dcb337fa1e162fed25919dbc919
description: Give your constituents a unified digital intake experience so they can apply for multiple government benefit programs at once. Constituents and their authorized representatives complete one combined application that checks their information against eligibility rules and prefills previously saved details to reduce retyping. Caseworkers get faster, lower-error intake, and supervisors gain consolidated workflows that improve compliance, oversight, and reporting accuracy across programs.
products:
  - Cross Cloud
release: "264"
---
# Apply for Multiple Benefits in a Single Application

Give your constituents a unified digital intake experience so they can apply for multiple government benefit programs at once. Constituents and their authorized representatives complete one combined application that checks their information against eligibility rules and prefills previously saved details to reduce retyping. Caseworkers get faster, lower-error intake, and supervisors gain consolidated workflows that improve compliance, oversight, and reporting accuracy across programs.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where Agentforce Public Sector is enabled.

**Who:** This capability is available to:

- **Company Community users (Salesforce Platform):** Require Customer Community Plus license. Assign the Authorized Representative Company Community Access for Public Sector permission set.

**Why:** Constituents often face fragmented processes and separate portals when applying for government assistance, which can lead to missed benefits and delayed support. A single integrated application unifies intake for programs such as the Low Income Home Energy Assistance Program (LIHEAP) and Supplemental Nutrition Assistance Program (SNAP). The application evaluates applicant data against preconfigured sample eligibility rules for LIHEAP and SNAP using parallel processing, and it prefills previously submitted profile data to save constituents' time. Because the intake journey is built on the Form Framework, the application evaluates conditional eligibility mid-application. If an applicant's income disqualifies them for a program, the application hides irrelevant fields and re-sequences the form steps automatically, so applicants complete only the forms for the programs they qualify for.

**How:** Define the rules used to prescreen applicants for your benefit programs by creating expression sets from prebuilt or custom templates, and then link those expression sets to their respective programs. Set up the default data flows to automatically save applicant information into application records. To enable authorized representatives to apply on a constituent's behalf, configure representative access and deploy the guided application flow to your Experience Cloud site.

#### See Also

- [Capture Authorized Representatives Information](https://help.salesforce.com/s/articleView?id=release-notes.rn_psc_capture_authorized_representatives_information.htm&release=264.0.0&type=5 "An authorized representative can start a benefit application for someone else, record consent for the capabilities they cover, and leave a trail the agency can review. Representatives never need the applicant's password, and they never impersonate the applicant. This release doesn't include a control to grant or revoke access.")
- [_Salesforce Developer_: Benefit Management Data Model (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/platform/data-models/guide/benefit-management.html)
- [_Salesforce Help_: Intergrated Application in Benefit Management (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.aps_bm_integrated_application_parent.htm&language=en_US)
- [_Salesforce Help_: Authorized Representative for Benefit Management (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.aps_authorized_representative.htm&language=en_US)