---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0fab0c4fd6c848bde77da88641d1ffd66e9c5c79c64ded76a84b4236f91eb6d
title: Set Up an Email Domain Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_email_domain_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_email_domain_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b557c89d145379b4e724e3c0b4e8994e185582f2b5e0a98205fbde52c79bb648
description: An email domain filter determines whether an email relay is restricted to specific domains. You can create multiple domain filters and set their priority order using the EmailDomainFilter object in the SOAP API. An email domain filter must be set up for email relay to work.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up an Email Domain Filter

An email domain filter determines whether an email relay is restricted to specific domains. You can create multiple domain filters and set their priority order using the EmailDomainFilter object in the SOAP API. An email domain filter must be set up for email relay to work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d144424e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144424e75 ">To configure an email domain filter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d144424e75 ">Email Administration, Customize Application, and View Setup </td>

          </tr>
        </tbody>
      </table>

If you plan to activate bounce management and email compliance management, confirm with your email admin that your company allows relaying email sent from Salesforce.

1. Set up an email relay[email relay](https://help.salesforce.com/s/articleView?id=sales.email_relay.htm&release=264.0.0&type=5 "You can set up an email relay for Salesforce-generated email by configuring Salesforce to automatically route email through your company’s Simple Mail Transfer Protocol (SMTP) server. If your company sends email from more than one email domain, you can configure an email relay for each domain."), if you haven’t already.
2. From Setup, in the Quick Find box, enter Email Domain Filters, and then select **Email Domain Filters**.
3. Select **Create Email Domain Filter**.
4. Configure these settings.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144424e156">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144424e159">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d144424e156 ">Sender Domain</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144424e159 ">
                  <p>Restricts the email relay to send emails based on the listed sender
                    domains. &nbsp;Enter a comma-separated list of sender domains or patterns allowed to
                    use the email relay. This field supports the wildcard character (*). The default
                    is *.</p>
                  <ul>
                    <li><code>example.com</code> - DomainOnly: Sign if sending domain matches
                      at the domain level only (<code>example.com</code>, but not
                      <code>mail.example.com</code>).
                    </li>

                    <li><code>*.example.com </code> - SubdomainsOnly: Sign if sending domain
                      matches at the subdomain level only (<code>mail.example.com</code>, but
                      not <code>example.com</code>).</li>

                    <li><code>example.com,*.example.com </code> - DomainAndSubdomains: Sign if
                      sending domain matches at the domain and subdomain levels
                      (<code>example.com</code> and <code>mail.example.com</code>).</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d144424e156 ">Recipient Domain</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144424e159 ">
                  <p>Restricts the email relay to send emails based on the listed recipient
                    domains. Enter a comma-separated list of recipient domains allowed to use the
                    email relay. This field supports the wildcard character (*). The default is
                    *.</p>
                  <p style="margin-bottom:0;">If you specify certain domains, such as <code>*.salesforce.com</code>
                    and <code>*.gmail.com</code>, emails sent to any other domain will not be
                    relayed. To allow emails to all recipients, use the wildcard character
                    (*).</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d144424e156 ">Email Relay</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144424e159 ">Specifies the relay host for the domain filter.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d144424e156 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144424e159 ">Enables or disables the domain filter.</td>

              </tr>
            </tbody>
          </table>
    
    The wildcard character (\*) must precede a second-level domain name. For example, `*.example.com` includes all subdomains of `example.com`.
5. Save the page.

If you set up multiple email domain filters, only the first matching filter applies. By default, email domain filters are evaluated in the order that they were created. Use the PriorityNumber field on the EmailDomainFilter object SOAP API to change the evaluation order. If no matching rule for email relay is found, then the email sends via the Salesforce Mail servers.

#### See Also

- [_SOAP API Developer Guide_: EmailDomainFilter](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_emaildomainfilter.htm#sforce_api_objects_EmailDomainFilter)