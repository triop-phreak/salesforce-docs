---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f09b7c7ab7ee236a578028e59f0439321d64d6c70bf1767ccfe5ce97227c238
title: Assign an Omni-Channel Flow to Route Cases from Email-to-Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_route_email_to_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_route_email_to_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2ed6e6ac6dc0a8695d3b9307a3468b51af0e7776556c98a871bccf71e0a030c
description: Route cases from your customer support emails to qualified support reps with an Omni-Channel flow.
products:
  - Service Cloud
release: "264"
---
# Assign an Omni-Channel Flow to Route Cases from Email-to-Case

Route cases from your customer support emails to qualified support reps with an Omni-Channel flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d147489e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147489e57 ">To assign an Omni-Channel flow to route cases</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147489e57 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

If you use Email-to-Case, use an Omni-Channel flow rather than a record-triggered flow to route cases to the right destination, such as queue or support rep. Avoid using other case assignment rules so that Email-to-Case routes cases using the logic in your Omni-Channel flow.

Inside the Omni-Channel flow you can build logic to route, or you can choose to not route the case. If an exception occurs while the flow executes, then the case is routed to the fallback queue.

1. Assign the Run Flows or Manage Flows permission to the automated case user. This user is defined in Setup under Support Settings.
2. From Setup, in the Quick Find box, enter Email-to-Case, and then select **Email-to-Case**.
3. Create or edit the routing address that your customers use to submit inquiries to your support team.
    
    For the Omni-Channel flow to be used for routing, this address must be verified.
4. In the Flow Settings section, specify the flow that you created to route your cases.
5. Specify a fallback queue.
    
    The fallback queue must use Case as the service channel object and have an Omni-Channel routing configuration.
    
    ![Specify an Omni-Channel flow and a fallback queue.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/email_to_flow_setup.png)
6. Click **Save**.

When a customer sends an email to your routing address, Email-to-Case creates a case if one doesn't exist. The flow then executes and directs the case to the appropriate Omni-Channel queue or support rep.