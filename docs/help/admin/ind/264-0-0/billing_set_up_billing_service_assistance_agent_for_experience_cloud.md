---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a90ad03bb1ce405eb5358368014b87db11f9fbfff123546fa2abaf6856a1dfc
title: Set Up Billing Service Assistance Agent for Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_set_up_billing_service_assistance_agent_for_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_set_up_billing_service_assistance_agent_for_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbc2318b44408585597417a4e5550268f095551d63cd3d15425a2f5cb6b57761
description: Configure service access, security, and data sharing so that external users can securely interact with Billing Service Assistance Agent through Embedded Messaging in an Experience Cloud site.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Billing Service Assistance Agent for Experience Cloud

Configure service access, security, and data sharing so that external users can securely interact with Billing Service Assistance Agent through Embedded Messaging in an Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license and the Revenue Cloud Billing license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94799e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94799e77 ">To create an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94799e77 ">
              <p>Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure you've completed these tasks.

- [Create an Experience Cloud site by using the Self-Service Billing Portal template](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&language=en_US&type=5)
- [Set Up Community and Partner Access for Agentforce in Revenue Management](https://help.salesforce.com/s/articleView?id=ind.rev_agent_set_up_community_and_partner_access_for_agentforce_in_revenue_cloud.htm&type=5&language=en_US)

These settings establish the trust boundaries that securely loads messages, scripts, and billing data while maintaining controlled access for community users.

After you complete this setup, customers can view billing information and engage with agents in a single Experience Cloud site, reducing support handoffs and administrative overhead.

## Enable Service Cloud Admin User Access

1. In Setup, find and select **Users**.
2. Open the admin user record.
3. Click **Edit**.
4. Select **Service Cloud User**.
5. Click **Save**.
6. If the Service Cloud User option isn’t available:
    1. Update the user’s licenses to include Service Cloud access.
    2. Save your changes.
    3. Reopen the user record and select **Service Cloud User**.

## Update the Embedded Messaging Deployment

1. [Set business hours in enhanced chat to default.](https://help.salesforce.com/s/articleView?id=service.miaw_business_hours.htm&type=5&language=en_US)
2. Click **Install Code Snippet**.
3. From the Chat Code Snippet, copy the scrt2URL.

## Add the SCRT URL as a CSP Trusted Site

1. In Setup, find and select **Trusted URLs**.
2. Click **New Trusted URL**.
3. Complete these fields:
    
    | Option | Value |
    | --- | --- |
    | API Name | Embedded\_Messaging\_SCRT |
    | Trusted Site URL | Paste the SCRT URL you copied earlier |
    | Active | Select |
    | CSP Context | All |
4. Under CSP Directives, select:
    - connect-src (scripts)
    - frame-src (iframe content)
5. Save your changes.

## Configure Security and Trusted URLs for the Site

1. Open your Experience Cloud site in Experience Builder.
2. Click **Settings**, and then select **Security & Privacy**.
3. Under Trusted Sites for Scripts, click **Add Trusted Site**.
4. Add the SCRT script entry:
    
    | Option | Value |
    | --- | --- |
    | Name | SCRT |
    | URL | SCRT URL from the Embedded Messaging JavaScript snippet |
5. Click **Add Site**.
6. Click **Add Trusted Site** again and add the Bootstrap script entry:
    
    | Option | Value |
    | --- | --- |
    | Name | Bootstrap |
    | URL | <site-domain>/assets/js/bootstrap.min.js |
7. Click **Add Site**.

## Configure CORS and Trusted URLs

1. [Configure Salesforce CORS Allowlist.](https://help.salesforce.com/s/articleView?id=xcloud.extend_code_cors.htm&type=5&language=en_US)
2. [Add the same domains listed in the CORS configuration to trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_specify.htm&type=5&language=en_US).

## Grant Community Users Access to Billing Data

1. [Create a sharing set with read-only access for these objects.](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_specify.htm&type=5&language=en_US)
    - Invoice
    - Billing Schedule Group
    - Billing Milestone Plan
    - Liable Summary
2. In Setup, find and select **Sharing Settings**.
3. Click **Edit**.
4. Locate Unit of Measure.
5. Set the default external acess to Public Read Only.
6. Save your changes.