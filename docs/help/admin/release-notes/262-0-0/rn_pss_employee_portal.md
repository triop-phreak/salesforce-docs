---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c2ed926adb8b681403bf7b8ae0f548f8b28dcaa2710e3950b09c64240707e70
title: Enable Internal Employees to Apply for Jobs Through Self-Service Portals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pss_employee_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pss_employee_portal.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e78f05b1a96b7a2d257a11e9c86bdd3f0227f6ae4034452a31ad1eeea9158add
description: Help public sector agencies manage internal recruitment by providing employees with a self-service portal to search for open positions and submit applications. The Employee Portal includes job search with filters for location, grade, and occupation, and online application submission with document upload using the Form Framework with Application Sections.
products:
  - Cross Cloud
release: "262"
---
# Enable Internal Employees to Apply for Jobs Through Self-Service Portals

Help public sector agencies manage internal recruitment by providing employees with a self-service portal to search for open positions and submit applications. The Employee Portal includes job search with filters for location, grade, and occupation, and online application submission with document upload using the Form Framework with Application Sections.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where Agentforce Public Sector, formerly Public Sector Solutions, is active.

**Who:** Requires Salesforce Platform Company Communities permission set for internal employee candidates.

**Why:** Previously, internal employees used manual or disconnected systems to apply for positions within their agency, which disconnected application data from HR records and made status tracking difficult. The Employee Portal provides a unified self-service experience. Employees can search for positions based on criteria like location, pay band, and occupation series, then apply online using the Form Framework with Application Sections, with support for document upload for resumes and supporting materials. This reduces HR administrative work and helps employees stay informed throughout the hiring process.

**How:** In Setup, enable the Employee Portal template from Experience Cloud. Assign the Salesforce Platform Company Communities permission set to internal employee candidates. Configure the job search component to support filtering by grade, pay band, occupation, and location. Use the Form Framework to configure Application Sections to structure the application form and pre-populate employee profile data. Define required document types for upload to support resume and supporting material submission.