---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 067bb3cfe0febbc258b9dce9ef1c74269e27cd15ced171c67a9abb0099065a37
title: Event Monitoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_em.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a90278d75ae2395cf44e8606cc0930169562442697a22d7fbeec2242198702f6
description: New event IDs and Transaction Security Policy controls improve the overall security posture of orgs and their users.
products:
  - Cross Cloud
release: "262"
---
# Event Monitoring

New event IDs and Transaction Security Policy controls improve the overall security posture of orgs and their users.

- **[Gain Deeper Insight with GraphQL Query Events](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_graphql_query.htm&release=262.0.0&type=5)**  
    GraphQL query event log files contain information about executed queries, including total execution time, the number of invocations, and any reported errors. This event data improves admin observability, enhancing org performance and security.
- **[Streaming of Login Events Available to All Customers](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_loginevent_streaming_free.htm&release=262.0.0&type=5)**  
    All customer orgs now have access to LoginEvent streaming. This allows them to have real-time visibility into login activities, which can be streamed easily. Storage is only available with a Shield or Event Monitoring license.
- **[Modify Transaction Security Policy Permission](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_modify_tsp_perm.htm&release=262.0.0&type=5)**  
    The new Modify Transaction Security Policy (TSP) permission provides an extra layer of control and security for your policies. This permission is required to create, delete, and update TSPs, and it supports Step-up Authentication for additional security. Users with only the Customize Application permission are now restricted to view-only access.
- **[New Profile and Role IDs](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_profile_role_ids.htm&release=262.0.0&type=5)**  
    Profile ID and Role ID have been added as new fields to all real-time events. This enhancement offers deeper user insights, enabling you to build Transaction Security Policies (TSPs) more quickly and declaratively.
- **[Report Export Transaction Security Policy](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_report_exports_tsp.htm&release=262.0.0&type=5)**  
    A new Transaction Security Policy (TSP) is available to enhance data protection across all orgs. This policy monitors report events and triggers Step-up Authentication if a user attempts to export more than 10,000 records through the user interface.
- **[TSP Notification Requirement Change](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_tsp_notif_req_change.htm&release=262.0.0&type=5)**  
    The requirement for a notification user in Transaction Security Policies (TSPs) is now optional. Existing policies are not effected.
- **[Monitor Administrative Changes to Profiles with Transaction Security Policies](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_transaction_security_policies.htm&release=262.0.0&type=5)**  
    Maintain a robust auditing framework and monitor elevated security privileges using Transaction Security Policies. Generate tracking events and block unauthorized changes in real time when salesforce admins modify or create user profiles with critical permissions. Track the specific removal of the TransactionSecurity Exempt permission.