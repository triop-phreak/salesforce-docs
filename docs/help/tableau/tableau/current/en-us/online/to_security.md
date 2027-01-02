---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ad3d7b98f0a42ba88b347f5083e6008ef91b3bd9d33c5ae85d79ae7c09961be
title: Security in the Cloud
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_security.md
canonical_url: https://help.tableau.com/current/online/en-us/to_security.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 53e0b6557777b2fbb46b2b3faa9bf4d10595e6addc7991e787e5e5a885909157
description: Overview of security features in Tableau Cloud.
---
[Skip to main content](#main-content)

# Security in the Cloud

Tableau understands that data is among the most strategic and important assets an organization has. We put the highest priority on maintaining the security and privacy of our customers’ data. Tableau enterprise-level security features manage operational security, user security, application security, network security, and data security.

To learn more, see the following resources on Tableau's website ([https://www.tableau.com](https://www.tableau.com)):

- [Tableau Cloud Security in the Cloud](http://www.tableau.com/learn/whitepapers/tableau-online-security-cloud) white paper.
- [Tableau Cloud tips: A security checklist for publishing data to the cloud](https://www.tableau.com/about/blog/2016/3/tableau-online-tips-4-things-consider-when-publishing-data-cloud-51950)

If you sign in to Tableau Cloud using TableauID credentials, you can use them also to sign in to the Tableau website.

## Operational Security

The Tableau Cloud infrastructure is hosted in a SAS-70 compliant data center that provides numerous controls and safeguards over customer data.

Your data is your own, even when stored in Tableau Cloud. Only your authorized users have access to data or workbooks stored in Tableau Cloud—Tableau employees and other Tableau customers do not.

Tableau does have access to and may monitor metrics that have to do with system utilization, account status, and performance.

## User Security

The only people who have access to your site and content are the users that site administrators or cloud administrators explicitly add. If a user is no longer authorized in your system, simply remove that person’s user account to revoke access to Tableau Cloud and your content stored there.

Tableau Cloud enforces an idle user session timeout of 2 hours. This means that users must re-authenticate after not using Tableau Cloud for a period of 2 hours. The idle session timeout value is a system setting that can't be modified.

### Tableau Account

Your Tableau Account provides secure, unified authentication to Tableau’s website and services.

Some of the security features of Tableau Accounts are:

- User sign-in is secured by HTTPS.
- Accounts are locked for a period of time after repeated unsuccessful sign-in attempts.
- Accounts are validated by user email to prove identity.
- Passwords are stored using cryptographic protection. Tableau employees and contractor do not have access to plain-text passwords.
- Multi-factor authentication (MFA) can be enabled for accounts that use Tableau authentication.

Tableau Cloud site administrators and cloud administrators have the option of using your organization’s identity provider for added control and convenience of users. For more information, see [Authentication](https://help.tableau.com/current/online/en-us/security_auth.htm) and [Tableau Cloud Manager Authentication](https://help.tableau.com/current/online/en-us/cloud_manager_auth.htm).

### Roles and Permissions

A role is a set of permissions that is applied to a project, workbook, view, or data source to manage user interaction. A wide range of specific permissions is available for each asset: view, create, edit, modify, delete, and more.

## Network Security

**Important:** Beginning with version 2025.2 (Tableau Desktop), 2025.3 (Tableau Server), and June 2025 (Tableau Cloud), Tableau uses OpenSSL 3.4.x and Level-2 security. Level-2 security requires keys of 2048 bits or longer. Any existing Level-1 security keys will no longer work and you will need to generate and deploy a new key pair. If you have been generating at least 2048-bit length keys as recommended, no action is necessary. For more information on generating keys, see [Generate an SSL Key](https://help.tableau.com/current/server/en-us/ssl_cert_create.htm#generate-a-key) in the Server Help.

All communication between users and Tableau Cloud is encrypted using SSL for secure transmission of data. Tableau Cloud supports TLS 1.2 and higher. For more information about TLS support, see the [Tableau Community](https://community.tableau.com/s/question/0D54T00000C5Q4mSAF/important-as-of-january-18th-2019-tableau-online-will-only-support-encrypted-connections-over-tls-12). A variety of encryption techniques ensure security from browser to server tier to repository and back. In addition, Tableau Cloud does not support HTTP/1.0 after the migration to Salesforce's [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1); customers must use HTTP/1.1 or higher for enhanced performance and security. Finally, Tableau has many built-in security mechanisms to help prevent spoofing, hijacking, and SQL injection attacks, and it actively tests and responds to new threats with monthly updates.

## Application Security

The Tableau Cloud environment is hosted in a multi-tenant configuration providing separation of users, data, and metadata across customers.

### Email notifications

Tableau employs Domain-based Message Authentication, Reporting, and Conformance (DMARC) to enhance email security. DMARC, an email validation system that protects both email senders and recipients against spam, phishing, and spoofing, works with SPF (Sender Policy Framework) and DKIM (DomainKeys Identified Mail) protocols to instruct email servers on how to handle unauthenticated emails. For example, DMARC helps prevent unauthorized senders from sending emails that falsely claim to be from Tableau, thus protecting users while Tableau's email notifications are trusted and delivered reliably.

DMARC is enabled by default for all Tableau email notifications, including Tableau Cloud Manager and site invitations, metrics, data-driven alerts, refresh failures, and so on.

## Data Security

Tableau Cloud eliminates the need to implement VPNs or tunnels into your corporate environment. Many data sources can be captured as extracts and then refreshed on a regular basis. To use automatic refreshes, you need to embed credentials in the connection information for the data source. For Google and Salesforce.com data sources, you can embed credentials in the form of OAuth 2.0 access tokens.

You can define additional security in your workbooks and data sources by adding user and data source filters. Tableau also provides a User Filter capability that can enable row-level data security using the user name, group, or full name of the current user. User filters allow you to set a filter on your data based on the identity of the person viewing the data. For example, the Western Sales Director could see results for sales in the West but not for other regions. You set user filters when you publish workbooks and data sources from Tableau Desktop.

For information on the alternatives you can use to implement row-level security in Tableau, see an [Overview of Row-Level Security Options in Tableau](https://help.tableau.com/current/online/en-us/rls_options_overview.htm).

### HIPAA Compliance

Tableau Cloud is compliant with the Health Information and Portability Accountability Act (HIPAA) and can be provided in a HIPAA-compliant manner to meet the needs of health care and life sciences users. For more information, review the “Tableau Cloud and the HIPAA Security Rule” white paper on the [Salesforce Trust | Compliance](https://compliance.salesforce.com/en/services/tableau) site.

### PCI-DSS Compliance

Tableau Cloud meets Payment Card Industry Data Security Standard (PCI-DSS) 4.0 compliance. Tableau’s PCI-DSS compliance is based on the Shared Responsibility Model. This model requires both Tableau Cloud, the service provider, and customers to follow their own responsibilities under this model for the environment to be fully PCI-DSS compliant. For more information about Tableau Cloud's commitment and responsibilities, and key considerations that you must make within the Shared Responsibility model to be fully compliant, see the [Keep Payment and Cardholder Data Secure with PCI-DSS Compliance for Tableau Cloud](https://www.tableau.com/blog/tableau-cloud-pci-dss-compliant) blog post and the “Tableau Cloud PCI DSS White Paper (EN)” on the [Salesforce Trust | Compliance](https://compliance.salesforce.com/en/services/tableau) site.

## Data Location

Tableau Cloud is hosted on Salesforce's [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1).

Tableau Cloud is structured so that you can choose the region where your site, and its data, is stored. As a new customer, you can select one of the following regions during the site setup process: 

<table style="width: 90%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="2">Territory</td>
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Region</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="6">Asia</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="6">Asia Pacific</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Australia</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">India</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Indonesia</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Japan</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Singapore</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">South Korea</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Europe</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Europe</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Germany</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Switzerland</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">UK</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">North America</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Canada</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Quebec</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">US-East</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Virginia</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">US-West</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Oregon</td>
                        </tr>
                    </tbody>
                </table>

If needed, you can migrate your existing site to a different region through the site migration process. Contact your Tableau Sales Account Manager to request this change.

Your site is backed up in the selected region on a regular basis. You can verify your site location by signing in to Tableau Cloud, noting the host name at the beginning of the URL, and then comparing it to the **Site Location** column in [IP addresses for data provider authorization](https://help.tableau.com/current/online/en-us/to_keep_data_fresh.htm#safelist). For example, URLs that begin with **10ax**, **10ay**, **10az**, **us-west-2b**, **prod-uswest-c** correspond to the US West - Oregon region. Data corresponding to a site in the US-West Oregon region is stored and backed up in Oregon.

- To request a new site, see the [Tableau Cloud](https://www.tableau.com/products/cloud-bi) product page.
- For more information about the Tableau Cloud maintenance schedule, see [Tableau Cloud System Maintenance](https://help.tableau.com/current/online/en-us/to_maintenance_schedule.htm).

## See also

[Keep Data Fresh](https://help.tableau.com/current/online/en-us/to_keep_data_fresh.htm#tableau-online-ip-addresses-for-data-provider-authorization)

[OAuth Connections](https://help.tableau.com/current/online/en-us/protected_auth.htm)

[Permissions](https://help.tableau.com/current/online/en-us/permissions.htm)

[How SAML Authentication Works](https://help.tableau.com/current/online/en-us/saml.htm)

[User Filtering](https://help.tableau.com/current/pro/desktop/en-us/help.htm#publish_userfilters.htm) (Tableau Help)