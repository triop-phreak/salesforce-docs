---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a37f9f2b7ac9945f9a3721ec0d30f20214ea4d007987f651e5dd53a607394ab
title: Shield Platform Encryption Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48e201fb8243a92c30d7e33cce83553dd4b85d220c8712117e9fbc822374f02c
description: Take the time to identify the most likely threats to your org. This process helps you distinguish data that needs encryption from data that doesn’t, so that you can encrypt only what you need to. Make sure that your tenant secret and keys are backed up, and be careful who you allow to manage your secrets and keys.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Shield Platform Encryption Best Practices

Take the time to identify the most likely threats to your org. This process helps you distinguish data that needs encryption from data that doesn’t, so that you can encrypt only what you need to. Make sure that your tenant secret and keys are backed up, and be careful who you allow to manage your secrets and keys.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:75%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144423e87">Best Practice</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144423e90">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Best Practice" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e87 ">Define a threat model for your organization</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e90 ">To identify the threats that are most likely to affect your organization, walk
            through a formal threat modeling exercise. Use your findings to create a data
            classification scheme, which can help you decide what data to encrypt.</td>

        </tr>
        <tr class="">
          <td data-label="Best Practice" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e87 ">Encrypt only where necessary</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e90 ">
            <ul>
              <li>Not all data is sensitive. Focus on information that requires encryption to meet
                your regulatory, security, compliance, and privacy requirements. Unnecessarily
                encrypting data impacts functionality and performance.</li>

              <li>Evaluate your data classification scheme early and work with stakeholders in
                security, compliance, and business IT departments to define requirements. Balance
                business-critical functionality against security and risk measures and challenge
                your assumptions periodically.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Best Practice" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e87 ">Create a strategy early for backing up and archiving keys and data</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e90 ">
            <p>If your tenant secrets are destroyed, reimport them to access your data. You are
              solely responsible for making sure that your data and tenant secrets are backed up
              and stored in a safe place. Salesforce cannot help you with deleted, destroyed, or
              misplaced tenant secrets.</p>
            <p>If you destroy a key by mistake and haven't backed it up, all your data encrypted
              with that key is unavailable.</p>
            <p style="margin-bottom:0;">If you destroy a search index tenant secret, your search indexes and their backups
              are unusable. All searches of encrypted data are logged as failed searches. The
              search indexes must be remade by customer support. Depending on the amount of data
              in your org, the search index can be very large, and it can take a while to fully
              recreate the search index.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Best Practice" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e87 ">Read the Shield Platform Encryption considerations and understand their
            implications on your organization</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e90 ">
            <ul>
              <li>Evaluate the impact of the considerations on your business solution and
                implementation.</li>

              <li>Test Shield Platform Encryption in a sandbox environment before deploying to a
                production environment. Encryption policy settings can be deployed using change
                sets.</li>

              <li>Before enabling encryption, fix any violations that you uncover. For example, if
                you reference encrypted fields in a SOQL ORDER BY clause, a violation occurs. Fix
                the violation by removing references to the encrypted fields.</li>

              <li>When requesting feature enablement, such as pilot features, give Salesforce
                Customer Support several days lead time. The time to complete the process varies
                based on the feature and how your org is configured.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Best Practice" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e87 ">Analyze and test AppExchange apps before deploying them</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e90 ">
            <ul>
              <li>If you use an app from the AppExchange, test how it interacts with encrypted data
                in your organization and evaluate whether its functionality is affected.</li>

              <li>If an app interacts with encrypted data that's stored outside of Salesforce,
                investigate how and where data processing occurs and how information is
                protected.</li>

              <li>If you suspect Shield Platform Encryption could affect the functionality of an
                app, ask the provider for help with evaluation. Also discuss any custom solutions
                that must be compatible with Shield Platform Encryption.</li>

              <li>Apps on the AppExchange that are built exclusively using Lightning Platform
                inherit Shield Platform Encryption capabilities and limitations.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Best Practice" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e87 ">Use out-of-the-box security tools</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e90 ">Shield Platform Encryption is not a user authentication or authorization tool. To
            control which users can see which data, use out-of-the-box tools such as field-level
            security settings, page layout settings, and sharing rules, rather than Shield Platform
            Encryption.</td>

        </tr>
        <tr class="">
          <td data-label="Best Practice" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e87 ">Grant the Manage Encryption Keys user permission to authorized users only</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e90 ">Users with the Manage Encryption Keys permission can generate, export, import, and
            destroy organization-specific keys. Monitor the key management activities of these users
            regularly with the setup audit trail.</td>

        </tr>
        <tr class="">
          <td data-label="Best Practice" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e87 ">Synchronize your existing data with your active key material</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e90 ">Existing field and file data is not automatically encrypted when you turn on Shield
            Platform Encryption. To encrypt existing field data, update the records associated with
            the field data. This action triggers encryption for these records so that your existing
            data is encrypted at rest. To encrypt existing files or get help updating other
            encrypted data, contact Salesforce. You can encrypt existing file data in the background
            using the <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_mass_encryption.htm&amp;release=264.0.0&amp;type=5" title="Periodically, you change your encryption policy. Or you rotate your keys. To get the most protection out of your encryption strategy with Shield Platform Encryption, synchronize new and existing encrypted data under your most recent encryption policy and keys. You can do this yourself or ask Salesforce for help.">Background
              Encryption Service</a> to ensure data alignment with the latest encryption policy
            and key material.</td>

        </tr>
        <tr class="">
          <td data-label="Best Practice" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e87 ">Handle currency and number data with care</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e90 ">Currency and Number fields can't be encrypted because they could have broad
            functional consequences across the platform, such as disruptions to roll-up summary
            reports, report time frames, and calculations. You can often keep private, sensitive, or
            regulated data of this variety safe in other encryption-supported field types.</td>

        </tr>
        <tr class="">
          <td data-label="Best Practice" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e87 ">Communicate to your users about the impact of encryption</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e90 ">Before you enable Shield Platform Encryption in a production environment, inform
            users about how it affects your business solution. For example, share the information
            described in Shield Platform Encryption considerations, where it's relevant to your
            business processes.</td>

        </tr>
        <tr class="">
          <td data-label="Best Practice" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e87 ">Encrypt your data using the most current key</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e90 ">When you generate a new tenant secret, any new data is encrypted using this key.
            However, existing sensitive data remains encrypted using previous keys. In this
            situation, Salesforce strongly recommends re-encrypting these fields using the latest
            key. Contact Salesforce for help with re-encrypting your data.</td>

        </tr>
        <tr class="">
          <td data-label="Best Practice" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e87 ">Use discretion when granting login as access to users or Salesforce Customer
            Support</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144423e90 ">
            <p>If you grant login access to a user, and they have field level security access to an
              encrypted field, that user is able to view encrypted data in that field in
              plaintext.</p>
            <p style="margin-bottom:0;">If you want Salesforce Customer Support to follow specific processes around asking
              for or using login as access, you can create special handling instructions. Salesforce
              Customer Support follows these instructions in situations where login as access may
              help them resolve your case. To set up these special handling instructions, contact
              your account executive.</p>
          </td>

        </tr>
      </tbody>
    </table>