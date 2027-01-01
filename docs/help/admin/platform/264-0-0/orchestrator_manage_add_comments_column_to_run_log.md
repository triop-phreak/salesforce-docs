---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1aedca2975a8877ae79b6465c1bd2271edd839505e1cddc4b45e6b55498555a2
title: Add a Comments Column to the Orchestration Run Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_manage_add_comments_column_to_run_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_add_comments_column_to_run_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 481c068f67814f7c31620e94e3926e817b84f3334942f8a48170de9350d9faa3
description: Add comments from flows called by orchestration steps to the Orchestration Run Log to customize log information.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add a Comments Column to the Orchestration Run Log

Add comments from flows called by orchestration steps to the Orchestration Run Log to customize log information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

1. From the Orchestration Run List View, click ![the setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/gear.png) and select **Edit Object**.
2. In the Orchestration Run setup page, click **Page Layouts**, and select **Orchestration Instance Layout**.
3. In the Related Lists section, click the ![The wrench icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/wrench.png) for Orchestration Run Log.
4. In the Related List Properties - Orchestration Run Log window, under Available Fields, select **Comments** and click ![The right arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/rightArrow.gif).
    
    The Comments field is added to the Selected Fields list.
5. To change the Comments field’s location in the Orchestration Run Log, use the up and down arrows.
6. Click **OK**, and then click **Save**.