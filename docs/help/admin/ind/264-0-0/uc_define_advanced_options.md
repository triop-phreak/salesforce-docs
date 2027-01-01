---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43d8c81aaba31f52bbfcec4007288394b3210879c5cb23477cc650e17918d644
title: Configure Advanced Service Process Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_define_advanced_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_define_advanced_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3d0c4205f4be7770b257c831dabc23a38647d5ac7e5b7779863357cb9420568
description: Run business logic before creating a process type record with a preprocessor, or connect service process automation to an external endpoint with an integration definition.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Advanced Service Process Options

Run business logic before creating a process type record with a preprocessor, or connect service process automation to an external endpoint with an integration definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">View supported product editions.</a></td></tr></tbody></table>

Before configuring an advanced option, create and deactivate the service process.

A preprocessor runs custom business logic before the service process creates a Case, Incident, or Service Request record. For example, use a preprocessor to check for duplicate pending requests.

An integration definition connects service process automation to an external endpoint, such as a banking or healthcare system. Use Open Editor to customize either option with Apex.

After you configure the required advanced options, activate the service process.

## Add a Preprocessor

1. From the Service Processes tab, open the service process to which you want to add a preprocessor.
2. Select the Preprocessor tab.
3. Click **Add Preprocessor**.
4. Select a preprocessor from the list.
5. Save your changes.
6. To customize the preprocessor logic with Apex, click **Open Editor**.

The preprocessor is associated with the service process and runs before the process type record is created.

## Add an Integration Definition

1. From the Service Processes tab, open the service process to which you want to add an integration definition.
2. Select the Integrations tab.
3. Click **Add Integration**.
4. Select an integration definition from the list.
5. Save your changes.
6. To customize the integration with Apex, click **Open Editor**.

The integration definition is associated with the service process and connects its automation to the external endpoint.