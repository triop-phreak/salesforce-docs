---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 862342e8c57667a9384e110ce573c699dbc0cc52c276f927a5ff3cff1b9c12a7
title: Associate Affected and Impacted CIs with IT Service Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_affctd_impctd_ci.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_affctd_impctd_ci.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7f3caba0ff56083cfab3b6f7d21138d7e3109307d454d139fe82ee8c67f78ff
description: Track how configuration items (CIs) relate to IT service records like incidents, problems, and change requests. Use affected and impacted CI references to improve context, speed up resolution, and reduce service disruption.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Associate Affected and Impacted CIs with IT Service Records

Track how configuration items (CIs) relate to IT service records like incidents, problems, and change requests. Use affected and impacted CI references to improve context, speed up resolution, and reduce service disruption.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have CMDB and Service Graph enabled.</td></tr></tbody></table>

When Configuration Management Database (CMDB) is integrated with incident, problem, and change records, you can reference relevant configuration items directly from these records. The references appear as affected CIs and impacted CIs, populated from live CMDB data.

Linking CIs with IT Service records helps you trace disruptions to the source, understand dependencies, and assess risk before taking action. The affected CIs and impacted CIs related lists appear on these records once CMDB is enabled and related permissions are configured.

Affected CIs are the configuration items directly involved in an incident, problem, or change request. Impacted CIs are the configuration items related to those affected CIs.

1. Open an incident, problem, or change request.
2. Click the **Related** tab.
3. On the **Affected CIs** related list, click **Add**.
    
    To identify affected CIs with Einstein instead, follow the steps in [Identify Affected Configuration Items for IT Service Records with Einstein](https://help.salesforce.com/s/articleView?id=service.it_srvcs_einstein_assign_cis.htm&release=264.0.0&type=5 "Einstein uses Data Cloud to identify configuration items (CIs) for incident, problem, and change request records. Use the Find Affected CIs action to analyze record descriptions, and get the ranked suggestions for affected CIs. These insights help find root cause of an issue, which reduces manual effort and accelerates resolution.").
4. In the **Add Configuration Item** window, select the configuration items.
5. Save your changes.
6. Repeat the above steps to add configuration items on the **Impacted CIs** related list.