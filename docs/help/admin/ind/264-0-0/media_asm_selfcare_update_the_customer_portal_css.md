---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edfe05d0c02ee01e5e20e10ed03d62ad1a2afa4efd9025f3b3751cce487a5a75
title: Update Self-Care Customer Portal CSS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_selfcare_update_the_customer_portal_css.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_selfcare_update_the_customer_portal_css.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc7f94cddb371d4c3a8192d3f2da0ad7acb7a0ebfad42e0ee6a6857a63fd2aac
description: Update the Advertising Sales Management Self-Care customer portal CSS.
products:
  - Media
release: "264"
---
# Update Self-Care Customer Portal CSS

Update the Advertising Sales Management Self-Care customer portal CSS.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the Digital Experiences Portal Builder, navigate to **Theme**.
2. Expand the drop-down menu and click **Edit CSS**.
3. Click **Override CSS**.
4. Copy and paste the following CSS.
    
    > button.slds-button.slds-button\_icon.search-inputSearchButton.search-inputSearchButton--right.slds-button\_icon-border { /\*rgin-left:20px;\*/ } .inverseTextColor { color: #444444 !important; } .selfRegister a.inverseTextColor{ color: #447BED !important; } c-sfi-ads-data-grid-row:nth-child(odd) .tableRow { background: rgba(218, 220, 221, 0.25); height:50px; } c-sfi-ads-data-grid-cell a { color: #447BED; font-family: 'Helvetica'; font-style: normal; font-weight: 400; font-size: 15px; } c-sfi-ads-data-grid-cell a:hover{ color:#447BED } input\[placeholder="Search"\] { border-radius: 20px; } .slds-gutters .slds-button\_neutral { background: #F9CB50; border-color: #F9CB50; border-radius: 32px; color: #0C132B; } .slds-button\_brand{ background:#F9CB50; border-color: #F9CB50; border-radius: 32px; color: #0C132B; } .slds-button\_brand:hover{ background:#F9CB50; } .slds-grid.slds-gutters.slds-m-bottom\_small.slds-p-horizontal\_small.adsgrid-flex-align\_bottom { justify-content: flex-end; } .slds-data-table-row{ height:50px; } .slds-data-table-head .slds-data-table-row { height: 34px; } .slds-data-table-head-cell{ background:white !important; } .comm-content-header.comm-layout-column.slds-col--padded { padding: 0px; } .slds-data-table-row-cell.ads-floating-cell\_first { display: flex !important; align-items: center; height: inherit; } .slds-data-table-body .grouped-header div.slds-data-table-row-cell { background-color: #E8F3FD; } .slds-data-table-row-cell { background: rgba(218, 220, 221, 0.25) !important; } .slds-data-table-row.tableRow div.slds-data-table-row-cell:first-child { padding-left: 32px; } .grouped-header div.slds-data-table-row-cell:first-child { font-weight: 700; font-size: 18px; font-weight: 700; color: #080707; } .inputIcon { margin-top: 8px !important; margin-left: 5px !important; } .inputBox { width: 90% !important; margin: 0px !important; height: 37px !important; box-shadow: none !important; } .inputContainer { border-radius: 9px !important; height: 40px !important; margin-bottom: 20px !important; padding: 0px !important; } c-sfi-ads-data-grid-cell { font-family: 'Helvetica'; font-style: normal; font-weight: 400; font-size: 15px; } .filter-customClass .slds-popover { width: 300px; z-index: 99999; position: absolute; margin-top: 11px; }