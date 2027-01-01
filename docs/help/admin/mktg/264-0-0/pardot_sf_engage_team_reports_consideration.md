---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcb8f16cb4748f912b74bcd3cb1b7b5a4f06f0fc896de4f84c894a624c3ca5fa
title: Considerations for Using Team Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_engage_team_reports_consideration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_engage_team_reports_consideration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9aca4e458871d86f8dcd2d15ba8498ab28b1303b9dc2cd49e24aed56f6cf6d8
description: When using Engage Team Reports, keep these considerations in mind.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Using Team Reports

When using Engage Team Reports, keep these considerations in mind.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Salesforce Engage is now known as Sales Emails and Alerts. You can expect to see the previous name in a few places until we replace it, including in the app itself.

- Your [user role hierarchy](https://help.salesforce.com/s/articleView?id=platform.admin_roles.htm&language=en_US) in Salesforce determines what the My Team’s Engage Sends filter shows. It's not possible to extend access by changing sharing settings of custom objects in the team reports package.
- Editing or deleting reports in the Engage Reports folder breaks team reports. To customize a report, make a copy.
- You don’t need an Engage license to work with team reports.
- The Send Engage Email button works only for users with an Engage license.
- Reports data created from the team reports objects counts toward your data storage limits in Salesforce.
- The custom objects created in the team reports package don’t count toward your custom object limits for your Salesforce edition.
- The Engage Reports folder is set to private by default.
- We recommend that you assign the connector user the View Setup and Configuration permission. This permission makes it easier for our support team to troubleshoot issues.
- Template data includes only stats from Engage Sends. It doesn’t include data from other emails, such as list emails and engagement programs.
- For email unsubscribes and opt-outs, team reports show the total number of times a prospect clicked unsubscribe or opt-out. This number can differ from Email Template Reports, which show a maximum of one unsubscribe or opt-out per prospect.