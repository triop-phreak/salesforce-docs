---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb15764fa33ff4a1b26fc1cd9f8df43ba490fd61494c2ff541fefcc91d347393
title: Configure Automatic Priority Assignment for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_priority_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_priority_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb74b181fff36da2dac82dfd7b49a66a377987cf493dd9afe691bda856bb3d3b
description: Simplify decision-making and speed up record creation by automatically defining priority for incidents, problems, and change requests based on their urgency and impact. Handle critical issues faster and track service-level agreements (SLAs) more easily.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configure Automatic Priority Assignment for IT Services

Simplify decision-making and speed up record creation by automatically defining priority for incidents, problems, and change requests based on their urgency and impact. Handle critical issues faster and track service-level agreements (SLAs) more easily.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27113e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27113e72 ">To configure priority assignment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27113e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From the Salesforce Go page, go to the **Features** tab and filter the features by selecting **Agentforce IT Service** from the Cloud dropdown menu.
2. Define priority assignment rules for Incident Management.
    1. On Incident Management, click **Get Started** or **Keep Going**.
    2. Next to Configure Rules for Automatic Incident Priority, click **Configure**.
    3. Turn on Automatic Priority Assignment for IT Service.
    4. Select a default priority.
    5. If you want to allow users to manually override the priority, select **Set Priority Manually**.
    6. Define priority assignment values based on urgency and impact, tailored to your company's needs.
        
        For example, if you define the value for both urgency and impact as High, set the value for priority as Critical.
    7. To define values for different combinations of urgency and impact, click **Add More**.
        
        We recommend defining the priority rules for all possible combinations of urgency and impact.
    8. Save your changes.
3. Similarly, configure these rules for Problem Management and Change Management.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

To ensure that critical issues are addressed first, a company defines a priority matrix for their IT team. For incidents with a high impact and high urgency, the priority is automatically set to critical. However, for an incident with high impact but low urgency, the priority is set to moderate to indicate it can be handled in a less immediate timeframe.

Here is an example table that aligns with industry standards for defining automatic priority assignment.

  
| Urgency | Impact | Priority |
| --- | --- | --- |
| High | High | Critical |
| High | Medium | High |
| Medium | High | High |
| Low | High | Moderate |
| High | Low | Moderate |
| Medium | Medium | Moderate |
| Medium | Low | Low |
| Low | Medium | Low |
| Low | Low | Low |