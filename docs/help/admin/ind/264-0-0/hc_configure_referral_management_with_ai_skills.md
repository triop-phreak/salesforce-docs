---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99f00bf9aae2940daf14219738b9b3c2d3329dfbe79387c69c3f1c6312e93304
title: Configure Referral Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_configure_referral_management_with_ai_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_configure_referral_management_with_ai_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d457421be9ffb9906a80f45a09eb992d2b41b36da54c51a058528c0d0ee17dea
description: Use a supported AI coding assistant to configure Clinical Service Requests, internal referral creation, lifecycle orchestration, and, when the required licenses are available, external referral intake.
products:
  - Health
release: "264"
---
# Configure Referral Management

Use a supported AI coding assistant to configure Clinical Service Requests, internal referral creation, lifecycle orchestration, and, when the required licenses are available, external referral intake.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165865e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165865e66 ">To set up Referral Management with an AI assistant:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165865e66 ">Salesforce admin access to the target org</td>

          </tr>
        </tbody>
      </table>

For required editions, licenses, and permissions, see [Requirements](https://help.salesforce.com/s/articleView?id=ind.hc_setup_referral_management_with_ai_skills.htm&release=264.0.0&type=5).

Complete Health Cloud Basic Setup, including Person Accounts, OmniStudio, and the Health Cloud Foundation. Confirm that Salesforce CLI is authenticated to the target org and that your supported AI coding assistant is connected to the Headless 360 MCP server.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note This setup requires Person Accounts and Digital Experiences. If they aren’t currently active, you will be prompted to enable them. Enabling these features is irreversible. Complete this setup in a new org. Custom implementations or existing org modifications might not be supported.

Ask the assistant to set up Referral Management, and let it validate the org first. You can skip a step and return to it later. The workflow detects existing metadata so it doesn't repeat completed configuration. Configure eligibility verification, prior authorization, scoring, outreach, appointment synchronization, and external intake only when their required licenses and integrations are available.

1. Validate prerequisites and licensing.
    
    Ask the assistant to set up Referral Management in the connected org. For example, enter “Set up Referral Management,” “Configure referrals in Health Cloud,” or “Prepare my org to receive and route patient referrals.”
    
    Let the assistant confirm that Health Cloud Basic Setup is complete, that Person Accounts, OmniStudio, and the Health Cloud Foundation are enabled, and that the Referral Management licenses needed for your path are provisioned. Resolve failed checks before you continue.
2. Configure Clinical Service Requests so that referral coordinators can view, track, and act on referral records.
    1. Configure the Clinical Service Request page layout, including components, related lists, and quick actions.
    2. Create a referral management path with seven stages from New through Closed.
    3. Enable Data Pipelines.
    4. Enable Actionable Segmentation.
    5. Create actionable lists for referral coordinators.
3. Set up the internal workflow that coordinators use to create referrals and manage them through the referral lifecycle.
    
    If Provider Search isn’t configured, coordinators can use the standalone Create Referral flow.
    
    After these steps, referral coordinators can create referrals, track referrals through defined stages, view actionable lists, create related cases automatically, and manage the referral lifecycle.
    
    1. Configure the Create Referral flow with patient lookup, provider search, and document upload.
    2. Integrate the Create Referral action with Provider Search results if Provider Search is configured.
    3. Configure case creation automation, including the record type, flow, and trigger.
    4. Confirm that all required subflows are active.
    5. Activate the Referral Management - Automate Clinical Service Request Review orchestration flow.
4. Prepare the capabilities that external providers use to submit referrals.
    
    Complete this step when Intelligent Document Reader, Experience Cloud, and related intake licenses are available.
    
    1. Prepare the guest-user referral form foundation.
    2. Configure Intelligent Document Reader for fax intake.
    3. Configure document templates.
    4. Map document data to referral fields.
    5. Plan the Experience Cloud integration.
5. Create and publish a site where external providers can submit referrals without logging in.
    
    This phase requires Experience Cloud licensing, Google reCAPTCHA configuration, and guest-user security configuration.
    
    1. Create an Experience Cloud site.
    2. Configure guest-user permissions.
    3. Obtain a reCAPTCHA v2 site key and secret key from the Google reCAPTCHA Admin Console.
    4. Configure reCAPTCHA verification and allowed domains.
    5. Create the Web-to-Case form.
    6. Clone the Create Referral OmniScript.
    7. Configure the OmniScript for guest users.
    8. Add the required site markup and branding.
    9. Update security settings for the reCAPTCHA domains.
    10. Add the OmniScript to the site.
    11. Publish the Experience Cloud site.
    12. Enable Referral Management Analytics.

After all the steps are completed, referral coordinators can:

- Create internal referrals.
- Track referrals through seven stages.
- View actionable referral lists.
- Create related cases automatically.
- Manage the referral lifecycle through Flow Orchestration.

After completing the applicable advanced steps, the organization can also support:

- Eligibility and benefits verification
- Prior authorization checking
- Predictive referral scoring
- Patient and provider outreach
- Appointment synchronization
- Agentforce Voice scheduling
- AI-assisted fax intake
- Referral submission by external providers
- Referral Management Analytics