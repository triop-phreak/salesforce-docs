---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2e861c7be51477ea01299ffd660f51b31f4b8846305468b0f7eada3ff172638
title: Submit Care Requests with the Care Request Extensions Unmanaged Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/care_request_submit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.care_request_submit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4188709dd3c01d6c1e1973ed99a2f231060d8d288a7557c01ab231a5ce73944f
description: You can use the Utilization Management app that’s part of the Health Cloud Care Request Extensions unmanaged package to submit requests. Care requests help you to work with a health plan to make sure that members get the appropriate care and providers get paid for their work. A care request includes the information such as member identifiers, a diagnosis, and the requested medication or service.
products:
  - Health
release: "264"
---
# Submit Care Requests with the Care Request Extensions Unmanaged Package

You can use the Utilization Management app that’s part of the Health Cloud Care Request Extensions unmanaged package to submit requests. Care requests help you to work with a health plan to make sure that members get the appropriate care and providers get paid for their work. A care request includes the information such as member identifiers, a diagnosis, and the requested medication or service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note This information is specific for users who use the Health Cloud Care Request Extensions unmanaged package. The package contains the Utilization Management app with the record types, page layouts, and other metadata to support request submission. However, we recommend that you use the new Utilization Management for Payers app and the guided OmniStudio process workflows to submit and review requests with ease.

The Utilization Management app helps you to create, submit, and track care requests. Health plans practice utilization management by reviewing care requests and approving or denying the services or medications described.

1. Use the App Launcher to go to the Utilization Management app. Below the list of existing care requests, pick a category for your new request.
    
    For example, if you’re requesting medication that’s been prescribed for a patient, click **Drug Request**.
    
    ![A typical configuration of the care request interface](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/care_request.png)
    
    Your Health Cloud admin must have configured the Create Care Request lightning component and set up your care request list to fit your organization's workflow. This example shows a typical configuration. Make sure to provide values for all required fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Make sure to enter either the member ID or the member's first and last names.
2. Identify the member and their care provider.
    
    Some of these fields are automatically filled out ahead of time. You can add more details, depending on how the request was created.
3. Provide the diagnosis that's driving this care request.
    
    The diagnosis codes are a critical piece of information that the reviewer needs.
4. Provide the details of any drug that's required, along with administration instructions.
5. Click **Save** when you've added all the information you want to send to the reviewer.

- **[Review Care Requests](https://help.salesforce.com/s/articleView?id=ind.utilization_management_payer.htm&release=264.0.0&type=5)**  
    The Health Cloud Utilization Management features let you work with plan members and contracted medical providers to interpret, administer, and explain the medical policies of the health plan. You can influence member care decision-making via case-by-case review of the appropriateness of care before it is provided.