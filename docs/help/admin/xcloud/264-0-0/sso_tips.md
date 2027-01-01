---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4d4d10565cbf103d3038d5fff8170775787b705d2b3a9e39f843d04e1642520
title: FAQs for Single Sign-On
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a463397273de6c699b60ea0849db6c0a414bc70fd7e45a5f63c0017c7f341dc4
description: Review these frequently asked questions (FAQs) to help you implement and troubleshoot single sign-on (SSO).
products:
  - Security
release: "264"
---
# FAQs for Single Sign-On

Review these frequently asked questions (FAQs) to help you implement and troubleshoot single sign-on (SSO).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic
            and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Federated Authentication is available in: <strong>All</strong> Editions</p>
            <p>Delegated
              Authentication is available in: <strong>Professional</strong>, <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong>
              Editions
            </p>
            <p style="margin-bottom:0;">Customer Portals and partner portals aren’t available in
              <strong>Database.com</strong>
            </p>
          </td>

        </tr>
      </tbody>
    </table>

What are the different ways that I can implement SSO?

You can configure your Salesforce org as an identity provider, a service provider, or both. For each of these use cases, you select the authentication protocol to use. Salesforce supports SSO with SAML and OpenID Connect. Salesforce also has preconfigured authentication providers that you can use to enable SSO with systems that have their own authentication protocols, like Facebook. For more information, see [Single Sign-On Use Cases](https://help.salesforce.com/s/articleView?id=xcloud.sso_use_cases.htm&release=264.0.0&type=5 "When you want users to move seamlessly between Salesforce orgs and applications without logging in repeatedly, set up single sign-on (SSO). Depending on the use case, you can configure SSO so users log in to your Salesforce org from a third-party application, such as a corporate portal. You can also set up SSO to allow users to log in to another application from your Salesforce org. You can even configure an SSO chain where users log in to a third-party application to access Salesforce and then use Salesforce to access another org. Or configure a less centralized login experience, where users can log in to multiple apps with the same user credentials."). To see a SAML SSO implementation where Salesforce is the identity provider, watch this [video](https://salesforce.vidyard.com/watch/izBK7xFMWhqJXsLuqD8kAJ).

Where can I view SSO errors?

You can view login errors in the Login History report. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Login History**.

Does SSO work outside my corporate firewall?

Yes. When users are outside the corporate firewall, they can use their network passwords to log in to Salesforce. Or, you can require users to connect to your corporate network before logging in.

Can I validate a SAML response?

Yes. After you configure SSO, to access the SAML Validation page from Setup, click **SAML Validation** on the Single Sign-On Settings page. If a user tries to log in to Salesforce and fails, the invalid SAML assertion is used to automatically populate the SAML Assertion Validator. On the SAML Validation page, if the SAML assertion isn’t automatically populated, you can enter the XML or base64-encoded SAML response that you received from your service provider. Salesforce validates the response against the values provided during SSO setup, and provides detailed information about the response.

Can I configure a start page and logout page that are specific to my company?

Yes.

Can I test my SSO configuration before implementing it?

Yes. Use a Developer Edition account or a sandbox to develop and test the configuration first. To sign up for a free Developer Edition account, go to [developer.salesforce.com](https://developer.salesforce.com/).

Keep in mind that sandbox copies are made with SAML disabled. Configuration information is preserved, except for the Salesforce Login URL. Salesforce Login URL is updated to match your sandbox URL after you re-enable SAML, for example, https://yourInstance.salesforce.com/. To enable SAML in the sandbox

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Single Sign-On Settings**.
2. Click **Edit**, and select **SAML Enabled**.

Can I prevent users from logging into Salesforce with their username and password?

Yes. You can require users to log in to Salesforce with SSO by disabling direct logins for all standard users. Preventing logins with a Salesforce username and password ensures that users can’t bypass your SSO system. Make sure affected users know the URL where they can access your SSO login page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note We don’t recommend disabling login credentials for Salesforce admins. As an admin, you must be able to log in directly to Salesforce with a username and password so you can respond to an SSO outage or other problem.

Can I enable SSO for Salesforce admins?

You’re welcome to enable SSO for Salesforce admins, but we recommend that you also allow some or all of your admins to log in directly using multi-factor authentication (MFA). Admins who can log in directly can address an outage or other problem with your SSO implementation. For example, consider a situation where your third-party SSO provider has a sustained outage. An admin can use the standard Salesforce login page to log in with their username, password, and MFA, and then they can disable SSO until the problem is resolved.

Access the standard login page by modifying the Salesforce URL. You can add login as a query string parameter, for example, https://northerntrailoutfitters-dev-ed.my.salesforce.com/?login. Or you can append login=true to the URL, for example, https://northerntrailoutfitters-dev-ed.my.salesforce.com/?login=true.

Can I Use Salesforce MFA for SSO?

Yes. You can use the free MFA service included in Salesforce for SSO configurations that use Salesforce as your identity provider. With this approach, users log in to Salesforce and are prompted to provide a supported MFA verification method to confirm their identity.

Can I Use My Third-Party Identity Provider’s MFA Service for SSO?

Yes. You can use your third-party identity provider’s MFA service to centralize your SSO and MFA solutions. And it provides MFA to external apps that integrate with the third-party identity provider. And when users log in through your identity provider, they’re granted high assurance access and Salesforce doesn’t require them to provide a verification method.

#### See Also

- [Single Sign-On](https://help.salesforce.com/s/articleView?id=xcloud.sso_about.htm&release=264.0.0&type=5 "Single sign-on (SSO) is an authentication method that enables users to access multiple applications with one login and one set of credentials. For example, after users log in to your org, they can automatically access all apps from the App Launcher. You can set up your Salesforce org to trust a third-party identity provider to authenticate users. Or you can configure a third-party app to rely on your org for authentication.")