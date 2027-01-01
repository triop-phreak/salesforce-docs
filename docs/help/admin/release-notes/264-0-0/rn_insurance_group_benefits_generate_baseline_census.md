---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdeab7841c6a1308de32c453accf0deb1fb7fc662e894a655267735dcfba9fe0
title: Speed Up Contract Midterm Adjustments and Renewals by Generating a Baseline Census
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_group_benefits_generate_baseline_census.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_group_benefits_generate_baseline_census.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 750abe0de93af49321803cda5e9cd94eed012108386219ec44dfe965f82f19e0
description: When your reps and your clients’ HR admins prepare to update contract terms or member details, they can start with a shared census built from an existing group insurance contract. The census includes demographic details for members and dependents, along with employee classes and plan selections drawn from policies active on a selected change date. HR admins check the census and provide roster or member updates, and your reps use the updated census to prepare renewal or endorsement quotes. With this common starting point, both teams can turn sooner to the changes that matter and spend less time reentering and reconciling census data.
products:
  - Cross Cloud
release: "264"
---
# Speed Up Contract Midterm Adjustments and Renewals by Generating a Baseline Census

When your reps and your clients’ HR admins prepare to update contract terms or member details, they can start with a shared census built from an existing group insurance contract. The census includes demographic details for members and dependents, along with employee classes and plan selections drawn from policies active on a selected change date. HR admins check the census and provide roster or member updates, and your reps use the updated census to prepare renewal or endorsement quotes. With this common starting point, both teams can turn sooner to the changes that matter and spend less time reentering and reconciling census data.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Digital Insurance.

**How**: Use the Generate Census API or set up a screen flow that invokes the Generate Census invocable action. Census generation runs asynchronously.