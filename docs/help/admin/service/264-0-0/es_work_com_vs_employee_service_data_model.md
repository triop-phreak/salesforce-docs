---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24bb6cc4612eac7501d123b5cdb05085fc2b715edb06425952ae4098a863a660
title: Work.com vs. HR Service Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_work_com_vs_employee_service_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_work_com_vs_employee_service_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48dbc7f5204a433b8b6fd5fd6dd01e178c120b05b4442bd8ee62aa4d476528f1
description: Review the differences between the Work.com and HR Service data models.
products:
  - Service Cloud
release: "264"
---
# Work.com vs. HR Service Data Model

Review the differences between the Work.com and HR Service data models.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

The Employee object is at the heart of the Work.com data model. Most functionalities are built around the Employee object. See [Understand the Work.com Data Model](https://developer.salesforce.com/docs/atlas.en-us.workdotcom_dev_guide.meta/workdotcom_dev_guide/wdc_cc_data_model.htm).

However, the HR Service data model uses a combination of the Person Account and Employee objects. The developer name of the Employee object in HR Service is Employee2. In the new data model, Person Account is the primary object for storing an employee’s data. All functionalities rely on the Person Account object. See [HR Service Data Model](https://help.salesforce.com/s/articleView?language=en_US&id=service.es_employee_service_datamodel.htm&type=5).