---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b26dfad327b04790fc87ec1827ba0c85d94f8421bbc0c799c6edf5efb3e0eba
title: Activity Visibility in the Activity Timeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_get_your_org_ready_activity_visibility_in_timeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_get_your_org_ready_activity_visibility_in_timeline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc471cdbc4a357224bdd428035451f586291a49cbb9c3952660e8ddca57e287b
description: The Activity Timeline provides a unified view of customer engagement across teams, helping users collaborate effectively. Configure visibility to balance these collaboration needs with compliance and data security requirements.
products:
  - Life Sciences
release: "264"
---
# Activity Visibility in the Activity Timeline

The Activity Timeline provides a unified view of customer engagement across teams, helping users collaborate effectively. Configure visibility to balance these collaboration needs with compliance and data security requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Depending on your organization’s data access and compliance requirements, you can control how activity information is displayed.

- Standard Salesforce Out-of-the-Box Platform Sharing: Users access activity records directly through Salesforce sharing rules and object permissions.
- Controlled Visibility (Custom Container Object): Users see high-level activity details, such as type, date, or ownership, without having access to sensitive information. Visibility is controlled through the sharing model defined in the container object.

- **[Configure Standard Activity Visibility](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_configure_standard_activity_visibility.htm&release=264.0.0&type=5)**  
    Ensure users can view and interact with supported engagement activities in the Activity Timeline based on your existing sharing rules and territory configurations.
- **[Set Up Controlled Visibility with a Custom Container Object](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_set_up_controlled_visibility_with_container_object.htm&release=264.0.0&type=5)**  
    Provide high-level activity awareness to users while restricting access to underlying sensitive or regulated records.