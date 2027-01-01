---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e8dc4f77dbb6e581b4df48b241d2091809ceb38377c101c1c43d46a0ef19f96
title: Types of Transaction Security Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/enhanced_transaction_security_policy_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6711f14db0eade2de864b7a4d2ca62267ca995ba3884cca469171a339049a0a
description: You can create transaction security policies on these Real-Time Event Monitoring events.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Types of Transaction Security Policies

You can create transaction security policies on these Real-Time Event Monitoring events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning
            Experience.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions</p>
            <p style="margin-bottom:0;">Requires Salesforce Shield or Salesforce Event Monitoring add-on
              subscriptions.</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[ApiEvent Policies](https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_types_api.htm&release=264.0.0&type=5)**  
    API events monitor API transactions, such as SOQL queries and data exports.
- **[ApiAnomalyEventStore Policies](https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_apianomalyeventstore.htm&release=264.0.0&type=5)**  
    API anomaly event policies monitor anomalies in how users make API calls.
- **[BulkApiResultEventStore Policies](https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_bulkapiresulteventstore.htm&release=264.0.0&type=5)**  
    Bulk API Result Event policies detect when a user downloads the results of a Bulk API request.
- **[CredentialStuffingEventStore Policies](https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_credentialstuff.htm&release=264.0.0&type=5)**  
    Credential stuffing event policies monitor when a user successfully logs into Salesforce during an identified credential stuffing attack. Credential stuffing refers to large-scale automated login requests using stolen user credentials.
- **[FileEvent Policies](https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_fileevent.htm&release=264.0.0&type=5)**  
    File event policies detect file-related events, such as when a user downloads a file containing sensitive information.
- **[ListViewEvent Policies](https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_listview.htm&release=264.0.0&type=5)**  
    List View event policies monitor when data is viewed or downloaded from your list views using Salesforce Classic, Lightning Experience, or the API.
- **[LoginEvent Policies](https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_types_login.htm&release=264.0.0&type=5)**  
    Login event policies track login activity and enforce your login requirements.
- **[PermissionSetEventStore Policies](https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_permissionseteventstore.htm&release=264.0.0&type=5)**  
    Permission set event policies monitor when users are assigned critical permissions in a permission set or a profile.
- **[ReportEvent Policies](https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_types_report.htm&release=264.0.0&type=5)**  
    Report event policies monitor when data is viewed or downloaded from your reports.
- **[ReportAnomalyEventStore Policies](https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_reportanomaly.htm&release=264.0.0&type=5)**  
    Report anomaly event policies monitor anomalies in how users run or export reports.
- **[SessionHijackingEventStore Policies](https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_sessionhijack.htm&release=264.0.0&type=5)**  
    Session hijacking event policies monitor when unauthorized users gain ownership of a Salesforce user’s session with a stolen session identifier.