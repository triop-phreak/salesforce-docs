---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a3c26cbf5b1accb1472e6eb51f98712ddf3ee0c5fb1e8d4efef69b282b8cea5
title: Migration Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_migration_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_migration_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdce147773d9a40f8c3d88c99f249fddec8e9d8feb6863c842c9b07f1ebd7ef1
description: Follow these steps to add a custom field on the Account object.
products:
  - Service Cloud
release: "264"
---
# Migration Prerequisites

Follow these steps to add a custom field on the Account object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. From Setup, go to the Object Manager tab.
2. From the list of objects, select **Account**.
3. From the left pane, select **Fields & Relationships**.
4. Click **New**.
5. Select Text as the data type, then click **Next**.
6. Enter EmployeeNumber as Field Label and Field Name.
7. Select the External ID checkbox, then click **Next**.
8. Click **Next** and save your changes.