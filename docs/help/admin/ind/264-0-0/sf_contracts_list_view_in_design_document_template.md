---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e384182f2c93c809558dbe65a829bfcd9e6292f79d9bad1d3899f62d5cf6fac4
title: List View In Design Document Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_list_view_in_design_document_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_list_view_in_design_document_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df61afa299b6f1d7a7f6a5f983d75f0fa20264846d817777ddbaadc46f3e7a17
description: The Design Document Template lists all the templates created in the designer. It includes templates created in Design Document Template as well as Document Template Designer (Omnistudio). You can directly open any version of the document template and perform supported actions such as Clone, Create New Version, Deactivate, and Delete.
products:
  - Salesforce Document Generation
release: "264"
---
# List View In Design Document Template

The Design Document Template lists all the templates created in the designer. It includes templates created in Design Document Template as well as Document Template Designer (Omnistudio). You can directly open any version of the document template and perform supported actions such as Clone, Create New Version, Deactivate, and Delete.

The details on the template designer include:

 
| Field | Description |
| --- | --- |
| Template Name | Name of the document template. |
| Template Type | The valid template types are Microsoft Word, Microsoft 365 Word, and Microsoft PowerPoint. |
| Usage Type | The usage type for the document template is derived based on the contract type configuration. By default, you see only the Contract Lifecycle Management usage type. You can configure additional usage types. |
| Status | The valid status of the document template version is restricted to active, draft, or archived. The valid status of the document template is active or inactive. The status of the document template is set to active when any one version of the document template is active. |
| Clone Only | Indicates whether the document template was exported using the industry-specific templates datapack (Yes) or a user manually created or cloned an exported document template (blank). To modify Clone Only templates, you must first clone the template to create a copy of the document template. You can’t delete or edit a Clone Only template. |
| Last Modified | Date and time of the last template modification. |

Click a template name in the Design Document Template tab to view the three latest versions, with the active version at the top. To view all document template versions in descending order, click ![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/sf_docgen_down_arrow.png) for a template and click **Show All Versions**. You can also view template details such as the name, status, and last modified date. Within the Design Document Template view, you can filter templates by Template Type, Usage Type, or Clone Only to find the desired templates.