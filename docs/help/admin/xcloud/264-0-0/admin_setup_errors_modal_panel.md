---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a96dcd88b47ac32e744e7eb7ad4e2ded83eda889553b7c73cad0e4bc0b12fdf9
title: View Errors in Error Windows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_setup_errors_modal_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_setup_errors_modal_panel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b0277f8dd440537e5cc1c1a03585fda6ebbc0e00533808f7589d411a7d303b2
description: Before Spring ’26, and by default, Lightning Experience shows runtime errors in an error window.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# View Errors in Error Windows

Before Spring ’26, and by default, Lightning Experience shows runtime errors in an error window.

These error windows interrupt whatever you are doing.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example

![Modal error window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/admin_errors_modal_panel.png)

Generally speaking, there’s not much you can do about these errors other than click **OK** and reload the page. If the error repeats, contact your Salesforce admin.

You can help to avoid the error repeating by doing one or both of these steps.

- If you can describe the steps that immediately preceded seeing the error, providing that information in the text box can help Salesforce or your admin to find and fix the problem.
- Sometimes there’s useful information in the **Technical Stuff** section, which is collapsed by default. If you’re using a custom app developed by your organization, expanding this section and copying the information to share with your development team can be extremely helpful.

#### See Also

- [View Errors in the Error Console](https://help.salesforce.com/s/articleView?id=xcloud.admin_setup_errors_error_console.htm&release=264.0.0&type=5 "When enabled, the Error Console captures and shows component and page errors without interrupting your work in Salesforce. The console collects non-fatal errors so you can see them when it’s convenient for you, and they don’t require interaction. Fatal errors still show in error windows that you must dismiss before continuing. The Error Console also collects fatal errors for later inspection.")