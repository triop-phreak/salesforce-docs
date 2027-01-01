---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e76c8f24bdbfd12ddf310dc5c66266104a8325b7a6a41d645abb0deabf3e07a2
title: Run Health Care Prior Authorization Check Scenario
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_hc_run_scenario.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_hc_run_scenario.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1a46a89c149422b3e50a2392b106fd20785c66164d0e234b36c600f17d1c6b4
description: Run the Health Care Prior Authorization Check flow to execute the Prior Authorization scenario and experience how Business Rules Engine performs calculations and provides the results.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Run Health Care Prior Authorization Check Scenario

Run the Health Care Prior Authorization Check flow to execute the Prior Authorization scenario and experience how Business Rules Engine performs calculations and provides the results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Flows, and then select Flows.
2. Click **Health Care Prior Authorization Check**.
3. Click **Run**.
4. Enter these healthcare details.
    1. Enter 675858989 as the member number.
    2. Select **\[Current Date\]** as the date of service.
    3. Enter Active as the member plan type.
    4. Enter these service codes.
        
        | Service Code Number | Service Code |
        | --- | --- |
        | Service Code 1 | CPT23456 |
        | Service Code 2 | CPT23457 |
        | Service Code 3 | CPT23458 |
        | Service Code 4 | CPT23459 |
5. Click **Next**.
6. For CPT23456, the health care administrative request is approved. Click **Next**. ![Prior Authorization Check output for the entered service code.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bre_sg_hc_output1.png)
7. Similarly for CPT23457 and CPT23458 the health care administrative request is approved, and for CPT23459, the health care administrative approval isn't required.
    
    ![Prior Authorization Check output for the entered service code.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bre_sg_hc_output4.png)