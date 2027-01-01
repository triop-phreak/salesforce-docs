---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c1d1c85df3bb7b7e7a600955d09892d127ef38cbdaa72e36cfaed8be1b019d0
title: Verify Email Deliverability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_email_verify_deliverability.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_email_verify_deliverability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 573ed634edf78f74b2136b2767cd9ae7d00641ccbb406864e87b0e6c764486f7
description: Make sure you can send email to students in Student Success Hub.
products:
  - Nonprofit
  - Education
release: "264"
---
# Verify Email Deliverability

Make sure you can send email to students in Student Success Hub.

Make sure that your org has the appropriate deliverability settings for sending email and that students are set up to receive email.

- Verify that all student Contact records have email addresses. For younger students, verify that their parent or guardian Contact records have email addresses.
- Verify your org's email deliverability settings. From Setup, search for then select **Deliverability**. Under Access to Send Email, set the Access level to **All email**.
- If your org includes a student portal, in the Administration workspace in Experience Builder, review the setup of Emails to make sure that email templates show the content you want and that students don't receive welcome emails until you're ready to open the portal's doors. See [Manage Your Student Portal](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_portal_manage.htm&release=264.0.0&type=5 "Customize site emails, add members, and preview, test, publish and promote your Student Success Hub portal.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note

- When working in your sandbox, avoid populating actual email addresses, because setting the Access level to All email sends email to people whose records are involved in your testing efforts.
- Student Success Hub installs a sample student email address. Remove or edit the address to avoid generating undeliverable messages.