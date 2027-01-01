---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c56b284f89d3e74719e13f6470a8ebf9970e1abfa0d3b05c7a300c52b9f6726
title: Enable Manager Provisioning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_enbl_mgr_pvsng.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_enbl_mgr_pvsng.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dc00afe9caf9a2001caeebff73b17945366e68cb9b537d9a70ff58981bde414
description: Automate manager assignments for Unified Employee License (UEL) profile users.
products:
  - Service Cloud
release: "264"
---
# Enable Manager Provisioning

Automate manager assignments for Unified Employee License (UEL) profile users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

User Permissions Needed   
| LICENSE NAME | LICENSE TYPE | PERMISSION SET |
| --- | --- | --- |
| SvcCloudEmpHubEmpUsrAddOn | User | Employee Hub HR User Add-On License |
| UnifiedEmployeeAddOn | User | Unified Employee Add On |

## Set Up Automated Manager Provisioning

Managers are provisioned through a scheduled process that runs twice a day.

1. From Setup, in the quick find box, find and select **Employee User Settings**.
2. Turn on **Provision Manager**.
3. To monitor the status of these automated background operations, select **View Processes**.

## Provision Managers Manually

You can manually trigger the provisioning process at any time to refresh existing records or assign managers to UEL users immediately.

1. From Setup, in the Quick Find box, find and select **Employee User Settings**.
2. Under Associate Manager Records, select **Run Manager Provisioning**.
3. To check the progress of manual provisioning, select **View Processes**.