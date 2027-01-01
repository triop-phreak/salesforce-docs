---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79edec8b4dfe283d2724833070add3ea9e196d204747accc1b5bc6cd84ba5a2f
title: Shared Responsibility Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shared_responsibility_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shared_responsibility_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa7ef5c22521e8bef31cf3fb2ff50e177e906c42b4e41251306e94f7dff3588c
description: B2C Commerce sites and platforms are attractive cyber attack targets. Cyber attackers look for locations where they try to steal sensitive data, such as credit cards, personally identifiable information (PII), and credentials. Cybercriminals also target the ordering workflow for profit. They can create fake orders, adjust coupons and promotions, and deny service to legitimate customers.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Shared Responsibility Model

B2C Commerce sites and platforms are attractive cyber attack targets. Cyber attackers look for locations where they try to steal sensitive data, such as credit cards, personally identifiable information (PII), and credentials. Cybercriminals also target the ordering workflow for profit. They can create fake orders, adjust coupons and promotions, and deny service to legitimate customers.

Salesforce takes security seriously and provides multiple security controls and settings that mitigate these risks. B2C Commerce uses a shared responsibility model in which the B2C Commerce platform and the customer have clearly defined roles and responsibilities.

As our customers' trusted adviser in data security, we use and make available these tools and practices to help strengthen their security.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d235755e40">Salesforce</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d235755e43">Customers</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d235755e40 ">
            <ul>
              <li> Promote the secure design and implementation
                of Salesforce infrastructure, platform, and
                applications. </li>

              <li> Manage outbound and inbound firewall rules. </li>

              <li> Enforce two-factor authentication (2FA) on
                sensitive Salesforce assets. </li>

              <li> Enforce data isolation per tenant. </li>

              <li> Run proactive code scans and pen tests on Salesforce
                platform code only. Salesforce is not responsible
                for customer code. </li>

              <li> Perform third-party security assessments and
                audits. </li>

              <li> Enforce controls to comply with industry
                standards. </li>

              <li> Monitor Salesforce assets continuously and respond to incidents. </li>

            </ul>
          </td>

          <td data-label="Customers" class="slds-cell-wrap" style="vertical-align:top;" headers="d235755e43 ">
            <ul>
              <li> Enforce secure communication protocols such
                as HTTPS and Secure File Transfer Protocol (SFTP). </li>

              <li> Restrict application-level access controls,
                for example, by using IP allowlisting and identity validation. </li>

              <li> Enforce 2FA on sensitive customer-managed
                interfaces. </li>

              <li> Assign proper roles and permissions and use well-defined user provisioning processes. </li>

              <li> Review and analyze audit logs promptly. </li>

              <li> Promote the secure design and implementation
                of custom code. </li>

              <li> Promote the secure sourcing, deployment, and
                maintenance of third-party integrations and
                extensions. </li>

              <li> Comply with relevant security standards and
                regulations. </li>

              <li> Monitor customer and custom third-party integration assets continuously and respond to incidents. </li>

              <li> Deploy anti-abuse, fraud detection, and
                prevention measures. </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [PCI Responsibility Matrix - Commerce Cloud](https://compliance.salesforce.com/en/documents/a00Kd00000z7FhbIAE)