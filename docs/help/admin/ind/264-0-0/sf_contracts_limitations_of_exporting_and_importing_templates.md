---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c495b3fd3e9595db2ad1e7c6dbac8d6d7e847001061ed3d86c6f737271b3b664
title: Limitations of Exporting and Importing Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_limitations_of_exporting_and_importing_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_limitations_of_exporting_and_importing_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9ff16a1ffd77a43daf6e297c889ef9fa27eb772a62486c30a7c28d4de5db899
description: To avoid any issues when you create and install managed package to export and import document templates in Salesforce orgs, you must be mindful of the limitations.
products:
  - Salesforce Document Generation
release: "264"
---
# Limitations of Exporting and Importing Templates

To avoid any issues when you create and install managed package to export and import document templates in Salesforce orgs, you must be mindful of the limitations.

- If a template in the target org has the same name as the template added in the package from the source org, the installation fails. To install the package, rename the template name in the source org and create another package.
- You can't import web templates from Vlocity Contract Lifecycle Management to Salesforce Contracts.