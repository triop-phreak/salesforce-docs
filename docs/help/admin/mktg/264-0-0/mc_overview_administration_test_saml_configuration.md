---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1df143ae98b44a2b1801ca9e51ad426df1b5caa4c709437bdb15f0741c27a63
title: Test Your SAML Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_administration_test_saml_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_administration_test_saml_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33d2d8c9e6e0c27a194eb72905c5b179d443bde8c14bc2aec539575fd3c6ac3e
description: Test your SAML enablement for Marketing Cloud Engagement on a single user before enabling others on your account.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Test Your SAML Configuration

Test your SAML enablement for Marketing Cloud Engagement on a single user before enabling others on your account.

1. In Setup, select **Users**.
2. Select the user, and click **Edit**.
3. Select **Single Sign-On Enabled**.
4. For Federation ID, enter the shared identifier.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note This ID is passed in the `<NameID>` tag in the SAML assertions that the identity provider sends to Marketing Cloud Engagement. For example, if you use an email address as the user identifier​,​ the Federation ID is the email address of that user.
5. Save your changes.

The user can now log in to Marketing Cloud Engagement via SSO. Users who are mapped to more than one account are prompted to select an account.

If you deactivate SSO and later reactivate it, perform this configuration process again.

#### See Also

- [Analyze a SAML Response](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_analyze_saml_response.htm&release=264.0.0&type=5 "Check the strength of the authentication signals that your SSO identity provider sends to Marketing Cloud Engagement, by using the SAML Response Analyzer.")